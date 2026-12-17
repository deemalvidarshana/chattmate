<script setup lang="ts">
interface StagedFile {
    type: string
    size: number
    filename: string
    url: string
    file_url?: string
}
defineProps<{
    files: StagedFile[]
    isImage: (type: string) => boolean
    getPreviewUrl: (file: StagedFile) => string
    formatFileSize: (size: number) => string
}>()
const emit = defineEmits<{
    (e: 'remove', index: number): void
    (e: 'preview', file: StagedFile): void
}>()
</script>

<template>
    <div class="file-previews-widget" aria-label="Files ready to send">
        <div
            v-for="(file, index) in files"
            :key="index"
            class="file-preview-widget"
        >
            <div class="file-preview-content-widget" style="cursor: pointer;">
                <img
                    v-if="isImage(file.type)"
                    :src="getPreviewUrl(file)"
                    :alt="file.filename"
                    class="file-preview-image-widget"
                    @click.stop="emit('preview', file)"
                    style="cursor: pointer;"
                />
                <div v-else class="file-preview-icon-widget" @click.stop="emit('preview', file)" style="cursor: pointer;">
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                    >
                        <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
                        <polyline points="13 2 13 9 20 9"></polyline>
                    </svg>
                </div>
            </div>
            <div class="file-preview-info-widget">
                <div class="file-preview-name-widget">{{ file.filename }}</div>
                <div class="file-preview-size-widget">{{ formatFileSize(file.size) }}</div>
            </div>
            <button
                type="button"
                class="file-preview-remove-widget"
                @click="emit('remove', index)"
                :aria-label="'Remove ' + file.filename"
            >
                ×
            </button>
        </div>
    </div>
</template>

<style scoped>
/* File upload styles for widget */
.file-previews-widget {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 12px;
  background: linear-gradient(135deg, rgba(243, 70, 17, 0.03) 0%, rgba(243, 70, 17, 0.01) 100%);
  border-radius: 12px;
  margin-bottom: 10px;
  border: 1px dashed rgba(243, 70, 17, 0.2);
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Modern File Preview Cards */
.file-preview-widget {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  background: linear-gradient(135deg, #ffffff 0%, #fafbfc 100%);
  border: 2px solid #e5e7eb;
  border-radius: 14px;
  font-size: 13px;
  position: relative;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow:
    0 2px 4px rgba(0, 0, 0, 0.04),
    0 1px 2px rgba(0, 0, 0, 0.02);
  max-width: 100%;
  overflow: hidden;
}

.file-preview-widget::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  background: linear-gradient(180deg,
    #818cf8 0%,
    #a78bfa 50%,
    #c084fc 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.file-preview-widget:hover {
  box-shadow:
    0 8px 16px rgba(124, 58, 237, 0.12),
    0 4px 8px rgba(124, 58, 237, 0.08);
  transform: translateY(-2px);
  border-color: #c4b5fd;
}

.file-preview-widget:hover::before {
  opacity: 1;
}

.file-preview-content-widget {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: linear-gradient(135deg, #f0f4ff 0%, #e9d5ff 100%);
  flex-shrink: 0;
  overflow: hidden;
  position: relative;
  box-shadow:
    0 2px 8px rgba(124, 58, 237, 0.1),
    inset 0 1px 2px rgba(255, 255, 255, 0.5);
}

.file-preview-content-widget::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg,
    rgba(255, 255, 255, 0.4) 0%,
    transparent 100%);
  pointer-events: none;
}

.file-preview-image-widget {
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: 10px;
  position: relative;
  z-index: 1;
  transition: transform 0.3s ease;
}

.file-preview-widget:hover .file-preview-image-widget {
  transform: scale(1.05);
}

.file-preview-icon-widget {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #7c3aed;
  position: relative;
  z-index: 1;
  transition: transform 0.3s ease;
}

.file-preview-widget:hover .file-preview-icon-widget {
  transform: scale(1.1) rotate(-5deg);
}

.file-preview-info-widget {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  flex: 1;
}

.file-preview-name-widget {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: 600;
  color: #1f2937;
  font-size: 13px;
  line-height: 1.4;
  letter-spacing: -0.01em;
}

.file-preview-size-widget {
  font-size: 11px;
  color: #9ca3af;
  font-weight: 500;
  letter-spacing: 0.01em;
}

.file-preview-remove-widget {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  min-width: 28px;
  background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
  border: 1.5px solid #fca5a5;
  border-radius: 8px;
  color: #dc2626;
  cursor: pointer;
  font-size: 20px;
  font-weight: bold;
  padding: 0;
  flex-shrink: 0;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  line-height: 1;
  box-shadow: 0 2px 4px rgba(220, 38, 38, 0.1);
}

.file-preview-remove-widget:hover {
  background: linear-gradient(135deg, #fca5a5 0%, #f87171 100%);
  border-color: #ef4444;
  color: white;
  transform: scale(1.1) rotate(90deg);
  box-shadow: 0 4px 8px rgba(220, 38, 38, 0.25);
}

.file-preview-remove-widget:active {
  transform: scale(1) rotate(90deg);
  box-shadow: 0 2px 4px rgba(220, 38, 38, 0.2);
}

</style>
