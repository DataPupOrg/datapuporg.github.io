<script lang="ts">
  import { onDestroy } from 'svelte';
  import Pup from './Pup.svelte';
  import { highlight, questions } from '../data/demo';

  type Stage = 'busy' | 'answered' | 'running' | 'ran';

  const TOSS_MS = 750;
  const STEP_MS = 550;

  let selected = $state(0);
  let stage = $state<Stage>('ran');
  let stepsDone = $state(questions[0].steps.length);
  let isTossing = $state(false);
  let isPetted = $state(false);

  const question = $derived(questions[selected]);
  const mood = $derived.by(() => {
    if (isPetted || stage === 'ran') return 'happy';
    if (isTossing) return 'look';
    return stage === 'busy' ? 'fetch' : 'idle';
  });

  let timers: ReturnType<typeof setTimeout>[] = [];

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function later(ms: number, action: () => void) {
    timers.push(setTimeout(action, ms));
  }

  function ask(index: number) {
    clearTimers();
    selected = index;
    isPetted = false;
    const { steps } = questions[index];

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      isTossing = false;
      stepsDone = steps.length;
      stage = 'answered';
      return;
    }

    stage = 'busy';
    stepsDone = 0;
    isTossing = true;
    later(TOSS_MS, () => (isTossing = false));
    steps.forEach((_, i) => later(TOSS_MS + (i + 1) * STEP_MS, () => (stepsDone = i + 1)));
    later(TOSS_MS + (steps.length + 1.5) * STEP_MS, () => (stage = 'answered'));
  }

  function run() {
    clearTimers();
    isPetted = false;
    stage = 'running';
    later(450, () => (stage = 'ran'));
  }

  function pet() {
    isPetted = true;
    later(1000, () => (isPetted = false));
  }

  onDestroy(clearTimers);
</script>

<div class="demo">
  <div class="stage">
    <button class="pup" class:hop={isPetted} onclick={pet} aria-label="Pet Biscuit">
      <Pup {mood} accent="#1c2030" size={236} />
    </button>
    {#if isTossing}
      <svg class="ball" style:--from-x={question.ballStart} width="56" height="56" viewBox="0 0 28 28" aria-hidden="true">
        <circle cx="14" cy="14" r="13" fill="#d3ea4a" stroke="#a4ba25" stroke-width="1.5" />
        <path d="M4 6Q12 14 4 22M24 6Q16 14 24 22" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" />
      </svg>
    {/if}
  </div>

  <div class="card">
    <svg class="paws" width="236" height="44" viewBox="0 98 120 22.4" aria-hidden="true">
      <g fill="#fbeacf" stroke="#c98a4b" stroke-width="2" stroke-linecap="round">
        <rect x="14" y="99" width="27" height="20" rx="10" />
        <rect x="79" y="99" width="27" height="20" rx="10" />
        <path d="M23 112V118M32 112V118M88 112V118M97 112V118" />
      </g>
    </svg>

    <div class="chat" aria-live="polite">
      <p class="question">{question.label}</p>
      <ul class="steps">
        {#each question.steps.slice(0, stepsDone) as step}
          <li>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8.5L6.5 12L13 4.5" fill="none" stroke="#1d7f4e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            {step}
          </li>
        {/each}
        {#if stage === 'busy'}
          <li><span class="dot"></span>{stepsDone === 0 ? 'Thinking' : 'Writing'}</li>
        {/if}
      </ul>

      {#if stage !== 'busy'}
        <div class="answer">
          <pre>{#each highlight(question.sql) as token}<span class={token.kind}>{token.text}</span>{/each}</pre>
          <div class="actions">
            <button class="run" onclick={run}>{stage === 'ran' ? 'Run again' : 'Run'}</button>
            <span>
              {#if stage === 'ran'}
                {question.rows.length} rows in {question.duration}
              {:else}
                {stage === 'running' ? 'Running' : 'Ready when you are'}
              {/if}
            </span>
          </div>
          {#if stage === 'ran'}
            <table>
              <thead>
                <tr>{#each question.columns as column}<th scope="col">{column}</th>{/each}</tr>
              </thead>
              <tbody>
                {#each question.rows as row}
                  <tr>{#each row as cell}<td>{cell}</td>{/each}</tr>
                {/each}
              </tbody>
            </table>
          {/if}
        </div>
      {/if}
    </div>

    <div class="asks">
      <p>Throw Biscuit a question</p>
      {#each questions as { label }, i}
        <button aria-pressed={i === selected} onclick={() => ask(i)}>{label}</button>
      {/each}
    </div>
  </div>
  <p class="note">A scripted demo on a made-up toy shop. In the app, Biscuit works on your own tables.</p>
</div>

<style>
  .stage {
    position: relative;
    display: flex;
    justify-content: center;
    height: 216px;
  }

  button {
    font-family: inherit;
    cursor: pointer;
  }

  .pup {
    width: 236px;
    height: 236px;
    padding: 0;
    border: 0;
    background: none;
  }

  .hop {
    animation: hop 0.45s ease 2;
  }

  .ball {
    position: absolute;
    left: calc(50% - 28px);
    top: 140px;
    z-index: 3;
    animation: toss 0.75s cubic-bezier(0.3, 0.1, 0.5, 1) both;
  }

  .card {
    position: relative;
    z-index: 2;
    padding: 30px clamp(16px, 2vw, 26px) 22px;
    border-radius: 22px;
    background: #fff;
    box-shadow: 0 18px 0 -6px var(--blue-dark);
    color: var(--ink);
    font-size: 16px;
  }

  .paws {
    position: absolute;
    left: calc(50% - 118px);
    top: -20px;
  }

  .chat {
    min-height: 392px;
  }

  .question {
    width: fit-content;
    margin-left: auto;
    padding: 9px 16px;
    border-radius: 16px 16px 4px 16px;
    background: var(--blue);
    color: #fff;
    font-size: 18px;
    font-weight: 500;
  }

  .steps {
    display: grid;
    gap: 4px;
    margin-top: 14px;
    padding: 0;
    list-style: none;
    color: var(--ink-soft);
  }

  .steps li {
    display: flex;
    align-items: center;
    gap: 9px;
  }

  .dot {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--lime);
    box-shadow: inset 0 0 0 1.5px #a4ba25;
  }

  .answer {
    margin-top: 14px;
    border: 1px solid var(--line);
    border-radius: 12px;
    overflow: hidden;
  }

  pre {
    padding: 14px 16px;
    overflow-x: auto;
    background: #f5f7fc;
    font-size: 14.5px;
    line-height: 1.6;
  }

  .keyword {
    color: #9d2bb0;
  }

  .function {
    color: #2a55d4;
  }

  .literal {
    color: #a2500b;
  }

  .actions {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 9px 12px;
    border-top: 1px solid var(--line);
    color: var(--ink-soft);
  }

  .run {
    min-height: 44px;
    padding: 0 20px;
    border: 0;
    border-radius: 9px;
    background: var(--blue);
    color: #fff;
    font-size: 16px;
    font-weight: 600;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
  }

  th,
  td {
    padding: 6px 16px;
    border-top: 1px solid var(--line);
    text-align: left;
  }

  th {
    color: var(--ink-soft);
    font-weight: 600;
  }

  th:last-child,
  td:last-child {
    text-align: right;
  }

  .asks {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 18px;
    padding-top: 16px;
    border-top: 1px solid var(--line);
  }

  .asks p {
    width: 100%;
    font-weight: 600;
  }

  .asks button {
    min-height: 44px;
    padding: 0 16px;
    border: 1.5px solid #a9afbf;
    border-radius: 22px;
    background: #fff;
    color: inherit;
    font-size: 16px;
    font-weight: 500;
  }

  .asks button[aria-pressed='true'] {
    border-color: var(--blue);
    background: var(--blue-pale);
  }

  .note {
    margin-top: 22px;
    font-size: 15px;
    text-align: center;
  }

  @keyframes toss {
    from {
      transform: translate(var(--from-x), 420px);
    }
    55% {
      transform: translate(calc(var(--from-x) * 0.45), -90px) rotate(300deg);
    }
    to {
      transform: rotate(540deg);
    }
  }

  @keyframes hop {
    40% {
      transform: translateY(-14px);
    }
  }
</style>
