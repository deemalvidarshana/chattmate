/*
Copyright 2024-2026 ChatterMate

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/

import { ref } from 'vue'
import { resolveWidgetUploadUrl } from '../webclient/widget-env'

// Allowed file types configuration (matching backend)
const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'])
const ALLOWED_DOCUMENT_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain',
  'text/csv',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
])
const ALLOWED_FILE_TYPES = new Set([...ALLOWED_IMAGE_TYPES, ...ALLOWED_DOCUMENT_TYPES])

// Extension to MIME type mapping
const EXTENSION_TO_MIME: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.txt': 'text/plain',
  '.csv': 'text/csv',
  '.xls': 'application/vnd.ms-excel',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
}

// Magic byte signatures for client-side validation
const MAGIC_BYTES: Record<string, { bytes: number[]; offset: number }[]> = {
  'image/jpeg': [
    { bytes: [0xff, 0xd8, 0xff, 0xe0], offset: 0 },
    { bytes: [0xff, 0xd8, 0xff, 0xe1], offset: 0 },
    { bytes: [0xff, 0xd8, 0xff, 0xe2], offset: 0 },
    { bytes: [0xff, 0xd8, 0xff, 0xdb], offset: 0 },
    { bytes: [0xff, 0xd8, 0xff, 0xee], offset: 0 }
  ],
  'image/png': [{ bytes: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], offset: 0 }],
  'image/gif': [
    { bytes: [0x47, 0x49, 0x46, 0x38, 0x37, 0x61], offset: 0 }, // GIF87a
    { bytes: [0x47, 0x49, 0x46, 0x38, 0x39, 0x61], offset: 0 }  // GIF89a
  ],
  'image/webp': [{ bytes: [0x52, 0x49, 0x46, 0x46], offset: 0 }], // RIFF
  'application/pdf': [{ bytes: [0x25, 0x50, 0x44, 0x46, 0x2d], offset: 0 }] // %PDF-
}

// Validate file magic bytes
async function validateMagicBytes(file: File): Promise<{ valid: boolean; error?: string }> {
  const mimeType = file.type
  
  // Text files don't have magic bytes
  if (mimeType === 'text/plain' || mimeType === 'text/csv') {
    return { valid: true }
  }
  
  // Office files (ZIP-based) start with PK
  if (mimeType.includes('openxmlformats') || mimeType === 'application/msword') {
    const buffer = await file.slice(0, 4).arrayBuffer()
    const bytes = new Uint8Array(buffer)
    // PK signature for ZIP-based or OLE for old Office
    if ((bytes[0] === 0x50 && bytes[1] === 0x4b) || 
        (bytes[0] === 0xd0 && bytes[1] === 0xcf)) {
      return { valid: true }
    }
    return { valid: false, error: 'File content does not match Office document format' }
  }
  
  const signatures = MAGIC_BYTES[mimeType]
  if (!signatures) {
    // Unknown type, will be validated server-side
    return { valid: true }
  }
  
  // Read first 16 bytes
  const buffer = await file.slice(0, 16).arrayBuffer()
  const fileBytes = new Uint8Array(buffer)
  
  // WebP special check
  if (mimeType === 'image/webp') {
    if (fileBytes[0] === 0x52 && fileBytes[1] === 0x49 && 
        fileBytes[2] === 0x46 && fileBytes[3] === 0x46 &&
        fileBytes[8] === 0x57 && fileBytes[9] === 0x45 &&
        fileBytes[10] === 0x42 && fileBytes[11] === 0x50) {
      return { valid: true }
    }
    return { valid: false, error: 'File content does not match WebP format' }
  }
  
  // Check signatures
  for (const sig of signatures) {
    let match = true
    for (let i = 0; i < sig.bytes.length; i++) {
      if (fileBytes[sig.offset + i] !== sig.bytes[i]) {
        match = false
        break
      }
    }
    if (match) return { valid: true }
  }
  
  return { valid: false, error: `File content does not match ${mimeType} format` }
}

// Validate file extension matches MIME type
function validateExtension(filename: string, mimeType: string): { valid: boolean; error?: string } {
  const ext = filename.toLowerCase().substring(filename.lastIndexOf('.'))
  
  if (!ext || ext === '.') {
    return { valid: false, error: 'File must have an extension' }
  }
  
  if (!(ext in EXTENSION_TO_MIME)) {
    const allowed = Object.keys(EXTENSION_TO_MIME).map(e => e.toUpperCase().replace('.', '')).join(', ')
    return { valid: false, error: `File type not allowed. Allowed: ${allowed}` }
  }
  
  const expectedMime = EXTENSION_TO_MIME[ext]
  
  // Handle jpg/jpeg equivalence
  if ((mimeType === 'image/jpeg' || mimeType === 'image/jpg') && 
      (expectedMime === 'image/jpeg' || expectedMime === 'image/jpg')) {
    return { valid: true }
  }
  
  if (expectedMime !== mimeType) {
    return { valid: false, error: `File extension ${ext} does not match content type` }
  }
  
  return { valid: true }
}

export function useWidgetFiles(canAttach: () => boolean, allowedMimeTypes: () => readonly string[] | null = () => null) {
  // File handling state
  const uploadedAttachments = ref<Array<{
    content: string
    filename: string
    type: string
    size: number
    url: string
    file_url: string
  }>>([])
  
  const previewModal = ref(false)
  const previewFile = ref<{
    url: string
    filename: string
    type: string
    file_url?: string
    size?: number
  } | null>(null)

  // Format file size for display
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  // Check if file is an image
  const isImageAttachment = (contentType: string): boolean => {
    return contentType.startsWith('image/')
  }

  // Generate download URL for attachments
  const getDownloadUrl = (fileUrl: string | undefined | null): string => {
    if (!fileUrl) return ''
    
    // Blob previews and absolute S3 URLs pass through; local paths already
    // carry the /api/v1 prefix, so they resolve against the API origin.
    return resolveWidgetUploadUrl(fileUrl)
  }

  // Generate preview URL for file display (similar to FileUpload.vue)
  const getPreviewUrl = (file: {url: string, file_url?: string}): string => {
    const urlToUse = file.file_url || file.url
    if (!urlToUse) return ''
    
    return resolveWidgetUploadUrl(urlToUse)
  }

  // Handle file selection from input
  const handleFileSelect = async (event: Event) => {
    const target = event.target as HTMLInputElement
    if (target.files && target.files.length > 0) {
      await uploadFiles(Array.from(target.files))
      // Reset the input value to allow selecting the same file again
      target.value = ''
    }
  }

  // Handle drag and drop
  const handleDrop = async (event: DragEvent) => {
    event.preventDefault()
    const files = event.dataTransfer?.files
    if (files && files.length > 0) {
      await uploadFiles(Array.from(files))
    }
  }

  // Handle paste events
  const handlePaste = async (event: ClipboardEvent) => {
    const items = event.clipboardData?.items
    if (!items) return

    const files: File[] = []
    for (const item of Array.from(items)) {
      if (item.kind === 'file') {
        const file = item.getAsFile()
        if (file) {
          files.push(file)
        }
      }
    }

    if (files.length > 0) {
      await uploadFiles(files)
    }
  }

  // Compress image if it's too large
  const compressImage = async (file: File, maxSizeKB: number = 500): Promise<{blob: Blob, base64: string}> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const img = new Image()
        img.onload = () => {
          const canvas = document.createElement('canvas')
          let width = img.width
          let height = img.height
          
          // Calculate new dimensions (max 1920px width/height while maintaining aspect ratio)
          const maxDimension = 1920
          if (width > maxDimension || height > maxDimension) {
            if (width > height) {
              height = (height / width) * maxDimension
              width = maxDimension
            } else {
              width = (width / height) * maxDimension
              height = maxDimension
            }
          }
          
          canvas.width = width
          canvas.height = height
          
          const ctx = canvas.getContext('2d')
          if (!ctx) {
            reject(new Error('Failed to get canvas context'))
            return
          }
          
          ctx.drawImage(img, 0, 0, width, height)
          
          // Start with quality 0.9 and reduce if needed
          let quality = 0.9
          const tryCompress = () => {
            canvas.toBlob((blob) => {
              if (!blob) {
                reject(new Error('Failed to compress image'))
                return
              }
              
              const sizeKB = blob.size / 1024
              
              // If still too large and quality can be reduced, try again
              if (sizeKB > maxSizeKB && quality > 0.3) {
                quality -= 0.1
                tryCompress()
              } else {
                // Convert blob to base64
                const reader = new FileReader()
                reader.onload = () => {
                  const base64 = (reader.result as string).split(',')[1]
                  resolve({ blob, base64 })
                }
                reader.readAsDataURL(blob)
              }
            }, file.type === 'image/png' ? 'image/png' : 'image/jpeg', quality)
          }
          
          tryCompress()
        }
        img.onerror = () => reject(new Error('Failed to load image'))
        img.src = e.target?.result as string
      }
      reader.onerror = () => reject(new Error('Failed to read file'))
      reader.readAsDataURL(file)
    })
  }

  // Attachments are staged in memory until Send; do not upload or delete on select/remove.
  let queueGeneration = 0
  const encode = (blob: Blob) => new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result).split(',')[1] || '')
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })

  const uploadFiles = async (files: File[]) => {
    if (!canAttach()) return
    const generation = queueGeneration
    const MAX_FILES = 3
    const available = MAX_FILES - uploadedAttachments.value.length
    if (!available) return
    if (files.length > available) alert('You can attach up to 3 files per message.')

    for (const file of files.slice(0, available)) {
      if (generation !== queueGeneration || !canAttach()) return
      if (uploadedAttachments.value.some(attachment => attachment.filename === file.name)) continue
      try {
        const mimeType = file.type || EXTENSION_TO_MIME[file.name.toLowerCase().slice(file.name.lastIndexOf('.'))] || ''
        const policy = allowedMimeTypes()
        if (policy && !policy.includes(mimeType)) {
          alert('This file type is disabled for this chat.')
          continue
        }
        const validExtension = validateExtension(file.name, mimeType)
        if (!ALLOWED_FILE_TYPES.has(mimeType) || !validExtension.valid) {
          alert(validExtension.error || 'This file type is not supported.')
          continue
        }
        const original = file.type === mimeType ? file : new File([file], file.name, { type: mimeType })
        const isImage = ALLOWED_IMAGE_TYPES.has(mimeType)
        const maxSize = isImage ? 5 : 10
        if (original.size < 1 || original.size > maxSize * 1024 * 1024) {
          alert('Choose a non-empty file no larger than ' + maxSize + ' MB.')
          continue
        }
        const signature = await validateMagicBytes(original)
        if (!signature.valid) {
          alert(signature.error || 'This file could not be validated.')
          continue
        }

        // Preserve the original type/extension. GIF and WebP must not be silently
        // re-encoded to JPEG: this changes the content the server sees.
        const compressible = mimeType === 'image/png' || mimeType === 'image/jpeg'
        const compressed = compressible && original.size > 500 * 1024
          ? await compressImage(original).catch(() => undefined)
          : undefined
        const useCompressed = !!compressed && compressed.blob.size < original.size
        const blob = useCompressed ? compressed.blob : original
        const content = useCompressed ? compressed.base64 : await encode(original)
        if (generation !== queueGeneration || !canAttach()) return
        const url = isImage ? URL.createObjectURL(blob) : ''
        uploadedAttachments.value.push({ content, filename: original.name, type: mimeType, size: blob.size, url, file_url: url })
      } catch (error) {
        console.error('Could not prepare attachment:', error)
        alert('Could not read this file. Try selecting it again.')
      }
    }
  }

  const revokePreview = (file: { url: string; file_url: string }) => {
    for (const url of new Set([file.url, file.file_url])) {
      if (url.startsWith('blob:')) URL.revokeObjectURL(url)
    }
  }
  const removeAttachment = (index: number) => {
    const file = uploadedAttachments.value[index]
    if (!file) return
    if (previewFile.value?.url && previewFile.value.url === file.url) closePreview()
    revokePreview(file)
    uploadedAttachments.value.splice(index, 1)
  }
  const clearAttachments = () => {
    queueGeneration++
    if (previewFile.value?.url?.startsWith('blob:')) closePreview()
    uploadedAttachments.value.forEach(revokePreview)
    uploadedAttachments.value = []
  }

  // Open file preview modal
  const openPreview = (file: {
    url: string
    filename: string
    type: string
    file_url?: string
    size?: number
  }) => {
    previewFile.value = file
    previewModal.value = true
  }

  // Close preview modal
  const closePreview = () => {
    previewModal.value = false
    // Don't clear previewFile immediately to allow smooth transition
    setTimeout(() => {
      previewFile.value = null
    }, 300)
  }

  // Check if file type is image (utility function)
  const isImage = (type: string): boolean => {
    return type.startsWith('image/')
  }

  return {
    uploadedAttachments,
    previewModal,
    previewFile,
    formatFileSize,
    isImageAttachment,
    getDownloadUrl,
    getPreviewUrl,
    handleFileSelect,
    handleDrop,
    handlePaste,
    uploadFiles,
    removeAttachment,
    openPreview,
    closePreview,
    clearAttachments,
    isImage
  }
}
