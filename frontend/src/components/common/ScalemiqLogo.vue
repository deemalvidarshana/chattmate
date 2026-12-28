<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  iconOnly?: boolean
  tone?: 'auto' | 'light' | 'dark'
}>(), { iconOnly: false, tone: 'auto' })

const stem = computed(() => props.iconOnly ? '/scalemiq-mini-icon' : '/scalemiq-mini')
</script>

<template>
  <span class="scalemiq-logo" :class="'scalemiq-logo--' + tone">
    <img v-if="tone !== 'dark'" class="scalemiq-logo__ink" :src="stem + '.svg?v=scalemiq'" alt="Scalemiq" />
    <img v-if="tone !== 'light'" class="scalemiq-logo__white" :src="stem + '-white.svg?v=scalemiq'" alt="Scalemiq" />
  </span>
</template>

<style>
.scalemiq-logo{display:inline-flex;height:32px;flex-shrink:0;vertical-align:middle}
.scalemiq-logo img{display:block;width:auto;height:100%;max-width:100%;object-fit:contain}
.scalemiq-logo--auto .scalemiq-logo__ink{display:none}
[data-theme="light"] .scalemiq-logo--auto .scalemiq-logo__ink{display:block}
[data-theme="light"] .scalemiq-logo--auto .scalemiq-logo__white{display:none}
</style>
