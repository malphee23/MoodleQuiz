<script setup>
import { useStudentStore } from '@/stores/studentStore';

const studentStore = useStudentStore()
</script>

<template>
    <div>
        <my-card class="test-status-block">
            <div :class="{
                'test-status-icon-green': studentStore.status === 1,
                'test-status-icon-red': studentStore.status === 2,
            }">
            </div>
            <div v-if="studentStore.status == 1" class="test-status-wait">
                Ожидаем начало тестирования
            </div>
            <div v-if="studentStore.status == 2" class="test-status-cancel">
                Тестирование отменено
            </div>
        </my-card>
    </div>
</template>

<style scoped>
.test-status-block {
    display: flex;
    align-items: center;
    justify-content: center;

    min-height: 50px;
}

.test-status-icon-green {
    width: 15px;
    height: 15px;
    border-radius: 50%;
    margin-right: 5px;
    border: none;
    background-color: var(--system-color);
}

.test-status-icon-red {
    width: 15px;
    height: 15px;
    border-radius: 50%;
    margin-right: 5px;
    border: none;
    background-color: var(--text-error-color);
}

.test-status-wait {
    color: var(--system-color);
    font-size: 1.2rem;
}

.test-status-cancel {
    color: var(--text-error-color);
    font-size: 1.2rem;
}
</style>