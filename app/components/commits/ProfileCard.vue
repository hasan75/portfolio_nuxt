<script setup lang="ts">
import type { GhProfile } from '#shared/types/github'

defineProps<{ profile: GhProfile | null }>()
</script>

<template>
  <div id="profile-card" class="profile-card reveal">
    <div id="gh-avatar" class="avatar" style="background: var(--bg-inset)"><img v-if="profile?.avatar_url" :src="profile.avatar_url" :alt="profile.login" style="width: 100%; height: 100%; object-fit: cover;"></div>
    <div class="meta">
      <div id="gh-name" class="name">{{ profile ? (profile.name || profile.login) : 'Loading profile…' }}</div>
      <div class="handle">@<a href="https://github.com/hasan75" target="_blank" rel="noopener">hasan75</a> &nbsp;·&nbsp; <span id="gh-bio">{{ profile ? (profile.bio || 'MSc student · Copenhagen') : '—' }}</span></div>
    </div>
    <div class="stats">
      <div><span id="gh-repos" class="n">{{ profile?.public_repos ?? '—' }}</span> &nbsp; public repos</div>
      <div><span id="gh-followers" class="n">{{ profile?.followers ?? '—' }}</span> &nbsp; followers</div>
    </div>
  </div>
</template>
