<script setup>
const model = defineModel()

defineOptions({ name: 'my-select' })

defineProps({
    options: {
        type: Array,
        default: () => []
    },
})
</script>

<template>
    <div>
        <select v-model="model" class="select">
            <option disabled value="">
                Выберите из списка
            </option>

            <option v-for="option in options" :key="option.value" :value="option.value">
                {{ option.name }}
            </option>
        </select>
    </div>
</template>

<style scoped>
.select {
    width: 100%;
    min-width: 50px;
    padding: 15px 20px;

    color: var(--text-color );
    font-size: 1rem;

    background-color: var(--back-color);
    border: solid 1px var(--border-color);
    border-radius: 12px;
}
</style>