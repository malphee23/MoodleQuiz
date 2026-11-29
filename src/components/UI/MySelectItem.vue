<script setup>
const model = defineModel()

const props = defineProps({
    value: {
        type: [String, Number],
        required: true
    },
})

function selectItem() {
    model.value = props.value
}

defineOptions({ name: 'my-select-item' })

</script>

<template>
    <div>
        <button @click="selectItem" type="button" class="select-item" :class="{ selected: model === value }">
            <div class="select-icon">

            </div>
            <div class="content">
                <slot></slot>
            </div>
        </button>
    </div>
</template>

<style scoped>
.select-item {
    display: flex;
    align-items: center;

    width: 100%;
    min-height: 50px;

    background-color: var(--cards-color);
    border: solid 1px;
    border-color: var(--border-color);
    border-radius: 12px;
    
}

.select-icon {
    width: 24px;
    height: 24px;
    flex-shrink: 0;
    margin: 10px;

    border: 2px solid var(--border-color);
    border-radius: 50%;
}

.content {
    color: var(--text-color);
    font-size: 1rem;
    align-items: center;
}

.selected {
    border-color: var(--system-color);
}

.selected .select-icon {
    background-color: var(--system-color);
    border-color: var(--system-color);
}
</style>