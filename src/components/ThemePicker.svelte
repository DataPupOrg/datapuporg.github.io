<script lang="ts">
  import Pup from './Pup.svelte';

  const themes = [
    { name: 'Light', background: '#fcfcfd', ink: '#1c2030', accent: '#0090ff' },
    { name: 'Dark', background: '#111113', ink: '#f2f3f7', accent: '#0090ff' },
    { name: 'Dark Violet', background: '#1a1523', ink: '#f3f0f7', accent: '#6e56cf' },
    { name: 'Dark Green', background: '#101b16', ink: '#eef6f1', accent: '#30a46c' },
    { name: 'Dark Orange', background: '#1c1410', ink: '#f7f1ec', accent: '#f76b15' },
    { name: 'Light Pink', background: '#fff3f9', ink: '#33152a', accent: '#d6409f' },
    { name: 'Light Mint', background: '#effcf8', ink: '#12312a', accent: '#86ead4' },
    { name: 'High Contrast', background: '#000000', ink: '#ffffff', accent: '#ffc53d' }
  ];

  let theme = $state(themes[2]);
</script>

<section class="band" style:background={theme.background} style:color={theme.ink}>
  <div class="wrap">
    <div class="pup"><Pup accent={theme.accent} size={280} /></div>
    <div class="text">
      <h2>Eight themes, and a bandana to match</h2>
      <p>Pick one and Biscuit changes too. Prefer a plain assistant? One switch turns the pup off.</p>
      <div class="themes">
        {#each themes as option}
          <button
            aria-pressed={option.name === theme.name}
            style:--accent={option.accent}
            onclick={() => (theme = option)}
          >
            <span></span>{option.name}
          </button>
        {/each}
      </div>
    </div>
  </div>
</section>

<style>
  section {
    transition: background-color 0.25s;
  }

  .wrap {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 36px 72px;
  }

  .pup {
    margin: 0 auto;
  }

  .text {
    flex: 1 1 min(100%, 480px);
  }

  p {
    margin: 16px 0 24px;
  }

  .themes {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  button {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 46px;
    padding: 0 16px 0 10px;
    border: 2px solid rgb(128 132 150 / 0.6);
    border-radius: 23px;
    background: transparent;
    color: inherit;
    font: 500 16px var(--sans);
    cursor: pointer;
  }

  button[aria-pressed='true'] {
    border-color: var(--accent);
  }

  button:focus-visible {
    outline-color: currentColor;
  }

  span {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: var(--accent);
  }
</style>
