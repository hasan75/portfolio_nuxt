<script setup lang="ts">
import { TEST_INPUTS, TEST_STEPS } from '~/data/home'

/* IV · The test: the MSc research as a worked example, scrubbed by the wheel.
   The guide marks a condition undecided, a variant is written beside it, the
   branches swap, real inputs agree, and the analyzer's answers do not. */

const section = useTemplateRef<HTMLElement>('section')
const stage = useTemplateRef<HTMLElement>('stage')
const steps = useTemplateRef<HTMLLIElement[]>('steps')
const inputs = useTemplateRef<HTMLLIElement[]>('inputs')
let lastP = -1
let reduce = false

function frame(force: boolean) {
  const p = reduce ? 1 : pinProgress(section.value!)
  if (!force && Math.abs(p - lastP) < 0.0005) return
  lastP = p
  const s1 = segment(p, 0.05, 0.2), sb = segment(p, 0.22, 0.34), so = segment(p, 0.34, 0.44), sw = segment(p, 0.4, 0.56)
  const s3 = [segment(p, 0.58, 0.64), segment(p, 0.63, 0.69), segment(p, 0.68, 0.74)]
  const s4 = segment(p, 0.76, 0.84), s5 = segment(p, 0.83, 0.9)
  const st = stage.value!.style
  st.setProperty('--s1', s1.toFixed(3)); st.setProperty('--s1t', segment(p, 0.12, 0.2).toFixed(3))
  st.setProperty('--sb', sb.toFixed(3)); st.setProperty('--so', so.toFixed(3)); st.setProperty('--sw', sw.toFixed(3))
  st.setProperty('--s4', s4.toFixed(3)); st.setProperty('--s5', s5.toFixed(3))
  inputs.value?.forEach((li, i) => li.style.setProperty('--o', s3[i]!.toFixed(3)))
  const step = p < 0.04 ? 0 : p < 0.22 ? 1 : p < 0.57 ? 2 : p < 0.75 ? 3 : 4
  steps.value?.forEach((li, k) => {
    li.classList.toggle('is-now', k + 1 === step)
    li.classList.toggle('is-done', k + 1 < step)
  })
  stage.value!.setAttribute('data-sc-verify-state', 'step=' + step + ';guide=' + s1.toFixed(2) + ';variant=' + sb.toFixed(2) + ';swap=' + sw.toFixed(2) + ';inputs=' + s3[2]!.toFixed(2) + ';verdict=' + s4.toFixed(2) + ';found=' + s5.toFixed(2))
  if (p >= 0.9) stage.value!.setAttribute('data-sc-verify-hold', 'true')
  else stage.value!.removeAttribute('data-sc-verify-hold')
}

useScrollLoop({ frame: () => { frame(false) }, resize: () => frame(true) })

onMounted(() => {
  reduce = prefersReducedMotion()
  if (reduce) {
    section.value!.removeAttribute('data-sc-act')
    section.value!.removeAttribute('data-sc-span')
    stage.value!.removeAttribute('data-sc-stage')
    stage.value!.style.minHeight = '100svh'
  }
  frame(true)
})
</script>

<template>
  <section id="test" ref="section" class="ch test g1" data-folio="IV · The test" data-sc-act="pin" data-sc-span="2.6">
    <div ref="stage" class="test__stage" data-sc-stage>
      <div class="ch__wrap test__grid">
        <div class="test__copy">
          <h2 class="ch-title"><span class="ch-num">IV</span>The test</h2>
          <p class="lead">Current MSc research at DTU. Does a Java static analyzer give the same answer for two ways of writing the same method?</p>
          <ol class="test__steps mono">
            <li v-for="(s, i) in TEST_STEPS" :key="s" ref="steps" :data-k="i + 1">{{ s }}</li>
          </ol>
          <p class="test__meta mono">In progress · DTU Compute, group of four · Java, JPAMB</p>
          <p class="onward test__onward"><NuxtLink class="ink-link" to="/work/#java-analyzers">Read about the project</NuxtLink></p>
        </div>
        <div class="test__bench" role="img" aria-label="Worked example. The method f returns 100 divided by x when x is greater than 0, otherwise 0. It is rewritten to test x less than or equal to 0 first, with the two returns swapped. On inputs minus 7, 0 and 7 both versions return 0, 0 and 14. An imprecise analyzer may still predict only ok for the original and ok or divide by zero for the variant.">
          <figure class="card card--a">
            <figcaption class="mono">Original</figcaption>
            <pre class="code"><span class="ln" style="--row:0"><span class="k">int</span> f(<span class="k">int</span> x) {</span><span class="ln" style="--row:1">  <span class="k">if</span> (<span class="cond">x &gt; 0</span>)</span><span class="ln" style="--row:2">    <span class="k">return</span> 100 / x;</span><span class="ln" style="--row:3">  <span class="k">return</span> 0;</span><span class="ln" style="--row:4">}</span><span class="guide-tag">undecided</span></pre>
            <p class="verdict mono"><b>{ ok }</b></p>
          </figure>
          <figure class="card card--b">
            <figcaption class="mono">Variant</figcaption>
            <pre class="code"><span class="ln" style="--row:0"><span class="k">int</span> f(<span class="k">int</span> x) {</span><span class="ln" style="--row:1">  <span class="k">if</span> (x <span class="op"><i class="was">&gt;</i><i class="now">&lt;=</i></span> 0)</span><span class="ln mv1" style="--row:2">    <span class="k">return</span> 100 / x;</span><span class="ln mv2" style="--row:3">  <span class="k">return</span> 0;</span><span class="ln" style="--row:4">}</span></pre>
            <p class="verdict mono"><b>{ ok, <span class="warn">divide by zero</span> }</b></p>
          </figure>
          <ul class="test__inputs mono">
            <li v-for="t in TEST_INPUTS" :key="t.x" ref="inputs"><span>x = {{ t.x }}</span><span>original {{ t.original }}</span><span>variant {{ t.variant }}</span><span class="ok">✓</span></li>
          </ul>
          <p class="test__found">Same behaviour, different answers. An imprecise analyzer can warn on only one of them, and no ground truth is needed to see it.</p>
        </div>
      </div>
    </div>
  </section>
</template>
