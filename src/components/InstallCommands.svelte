<script lang="ts">
  const commands = `git clone https://github.com/DataPupOrg/DataPup.git
cd DataPup
npm install
npm run dev`;

  let label = $state('Copy commands');

  async function copy() {
    try {
      await navigator.clipboard.writeText(commands);
      label = 'Copied';
    } catch {
      label = 'Select the text to copy it';
    }
  }
</script>

<div>
  <pre>{commands}</pre>
  <button onclick={copy}>{label}</button>
</div>

<style>
  div {
    padding: 22px 24px;
    border-radius: 16px;
    background: #11141f;
  }

  pre {
    overflow-x: auto;
    font-size: 16px;
    line-height: 1.9;
  }

  button {
    min-height: 46px;
    margin-top: 16px;
    padding: 0 20px;
    border: 0;
    border-radius: 10px;
    background: var(--lime);
    color: var(--ink);
    font: 700 16px var(--sans);
    cursor: pointer;
  }

  button:focus-visible {
    outline-color: #fff;
  }
</style>
