<script setup lang="ts">
import type { WorkEntry } from '#shared/types/content'

defineProps<{ entry: WorkEntry }>()
</script>

<template>
  <article :id="entry.id" class="entry reveal-group" :class="{ private: entry.private }">
    <div class="entry-head">
      <span class="num">§ {{ entry.num }}</span>
      <span class="rule"></span>
      <span class="meta">
        <span>{{ entry.period }}</span>
        <span class="status" :class="entry.status.cls">{{ entry.status.label }}</span>
      </span>
    </div>

    <h2 class="entry-title">
      <span class="kind">{{ entry.kind }}</span>
      <span v-html="entry.title" />
    </h2>

    <div class="entry-body reveal-group">
      <div class="reveal-group" :class="{ 'entry-prose-group': entry.group }">
        <p v-for="(p, i) in entry.prose" :key="i" class="entry-prose" v-html="p" />

        <div v-if="entry.callout" class="callout-ndas" aria-label="Confidentiality note">
          <span class="tag">NDA</span>
          <span v-html="entry.callout" />
        </div>
      </div>

      <aside class="entry-spec" :aria-label="entry.specLabelled ? 'Specification' : undefined">
        <dl>
          <template v-for="row in entry.spec" :key="row.dt">
            <dt>{{ row.dt }}</dt>
            <dd v-html="row.dd" />
          </template>
        </dl>
      </aside>
    </div>

    <div v-if="entry.links" class="entry-links">
      <template v-for="l in entry.links" :key="l.label">
        <a v-if="l.href" :href="l.href" class="ink"><span class="arr">→</span> {{ l.label }}</a>
        <span v-else class="disabled"><span class="arr">→</span> {{ l.label }}</span>
      </template>
    </div>
  </article>
</template>
