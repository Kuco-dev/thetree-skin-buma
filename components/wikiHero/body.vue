<template>
    <bHeroBody>
        <template #title>
            <template v-if="!!$store.state.page.data?.document && $store.state.page.viewName !== 'error'">
                <span v-if="$store.state.page.data.document.forceShowNamespace !== false" class="namespace"
                    >{{ $store.state.page.data.document.namespace }}:</span
                >{{ $store.state.page.data.document.title }}
            </template>
            <template v-else>
                {{ $store.state.page.title }}
            </template>
        </template>
        <template #subtitle>
            <span v-if="$store.state.page.viewName === 'wiki' && $store.state.page.data.date">
                <localDate :date="$store.state.page.data.date" />에 마지막으로 수정됐습니다.
            </span>

            <span v-else-if="$store.state.page.viewName === 'notfound'"> 존재하지 않는 문서입니다. 직접 자유롭게 기여해보세요! </span>

            <span v-else> Powered by the tree engine </span>
        </template>
    </bHeroBody>
</template>

<style lang="css" scoped>
.namespace {
    opacity: 70%;
}
</style>

<script setup>
import localDate from '~/components/localDate.vue';
import bHeroBody from '../bulma/b-heroBody.vue';

import { watch, onMounted } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

function updateJeorigaImage(viewName) {
  const article = document.querySelector('.wiki-article')
  const existing = document.querySelector('#jeoriga-watermark')

  if (existing) existing.remove()

  if (viewName === 'notfound' && article) {
    const count = 2 // notfound 이미지 개수
    const randomNum = Math.floor(Math.random() * count) + 1
    const randomSrc = `/notfound${randomNum}.png`
    const alertBox = article.querySelector('.thetree-alert')
    article.insertAdjacentHTML(
      'afterbegin',
      `<img id="jeoriga-watermark"
	    src="${randomSrc}"
            style="width: 299px;opacity:0.4;right: 0px;padding-right:10px;margin-right:20px;z-index: -1;position: absolute;">`
    )
  }
}

onMounted(() => {
  updateJeorigaImage(store.state.page.viewName)

  watch(
    () => store.state.page.viewName,
    (newVal) => updateJeorigaImage(newVal)
  )
})
</script>
