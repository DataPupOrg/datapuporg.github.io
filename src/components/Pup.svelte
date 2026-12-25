<script lang="ts">
  interface Props {
    mood?: 'idle' | 'look' | 'fetch' | 'happy';
    accent?: string;
    size?: number;
  }

  let { mood = 'happy', accent = '#3e63dd', size = 240 }: Props = $props();
</script>

<svg viewBox="0 0 120 120" width={size} height={size} role="img" aria-label="Biscuit, a retriever puppy">
  <path d="M22 118C24 96 40 88 60 88C80 88 96 96 98 118Z" fill="#d99a58" />
  <path d="M34 90C50 99 70 99 86 90L89 98C78 105 71 107 60 117C49 107 42 105 31 98Z" fill={accent} />
  <path d="M60 16C86 16 98 34 98 56C98 80 82 94 60 94C38 94 22 80 22 56C22 34 34 16 60 16Z" fill="#e2a663" />
  <path d="M60 16C67 16 70 30 69 48L51 48C50 30 53 16 60 16Z" fill="#fbeacf" />
  <path d="M34 22C16 20 6 38 8 58C9 72 17 78 23 71C31 61 30 42 40 30C43 26 40 23 34 22Z" fill="#a9642f" />
  {#if mood === 'look'}
    <path d="M74 24C78 6 96 0 108 6C116 11 118 26 110 42C107 48 102 50 97 46C92 38 84 32 74 24Z" fill="#a9642f" />
  {:else}
    <path d="M86 22C104 20 114 38 112 58C111 72 103 78 97 71C89 61 90 42 80 30C77 26 80 23 86 22Z" fill="#a9642f" />
  {/if}
  <ellipse cx="60" cy="72" rx="24" ry="18" fill="#fbeacf" />
  <path d="M50 62C50 57 70 57 70 62C70 68 64 72 60 72C56 72 50 68 50 62Z" fill="#33262a" />
  {#if mood === 'happy'}
    <path d="M36 52Q42 43 48 52M72 52Q78 43 84 52" fill="none" stroke="#33262a" stroke-width="4" stroke-linecap="round" />
    <path d="M54 79H66V86C66 94 54 94 54 86Z" fill="#e8737a" />
  {:else}
    <g transform={mood === 'look' ? 'translate(4 4)' : undefined}>
      <circle cx="42" cy="50" r="5.2" fill="#33262a" />
      <circle cx="78" cy="50" r="5.2" fill="#33262a" />
      <circle cx="44" cy="48" r="1.7" fill="#fff" />
      <circle cx="80" cy="48" r="1.7" fill="#fff" />
    </g>
  {/if}
  {#if mood === 'fetch'}
    <path d="M45 76Q60 71 75 76Q74 86 60 87Q46 86 45 76Z" fill="#33262a" />
    <circle cx="60" cy="86" r="14" fill="#d3ea4a" stroke="#a4ba25" stroke-width="1.5" />
    <path d="M49 78Q57 86 49 94M71 78Q63 86 71 94" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" />
  {:else}
    <path d="M60 72V77M60 77Q54 83 48 79M60 77Q66 83 72 79" fill="none" stroke="#33262a" stroke-width="2.6" stroke-linecap="round" />
  {/if}
</svg>

<style>
  svg {
    display: block;
    overflow: visible;
  }
</style>
