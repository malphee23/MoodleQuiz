<script setup>
import { ref } from 'vue';

import JoinBlock from '@/components/JoinBlock.vue';
import StudentJoinList from '@/components/StudentJoinList.vue';
import QuizHeader from '@/components/QuizHeader.vue';
import { useStudentStore } from '@/stores/studentStore';

const studentStore = useStudentStore()
</script>

<template>
    <div class="main">
        <quiz-header :test-name="studentStore.testName"></quiz-header>

        <div class="top-section">
            <div class="join-call">
                Подключайтесь к тесту
            </div>

            <div class="joined-student-status">
                <div class="joined-student-status-counter">
                    {{ studentStore.students.length }}
                </div>
                <div class="joined-student-status-text">
                    студентов подключились
                </div>
            </div>
        </div>

        <div class="join-page">
            <join-block></join-block>
            <div class="student-column">
                <student-join-list :students="studentStore.students"></student-join-list>
                <my-button @click="$router.push('/connect')" class="btn-start">Начать тест -></my-button>
            </div>
        </div>
    </div>

</template>

<style scoped>
header {
    display: flex;
    align-items: center;
    gap: 2vw;
    border-bottom: 2px solid var(--border-color);
    padding-bottom: 20px;
}

.main {
    display: flex;
    flex-direction: column;
    height: 100dvh;
    padding: 16px 24px 24px;
    overflow: hidden;
}

.top-section {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    flex-wrap: wrap;

    gap: 12px;
    margin: 16px 0;

    color: var(--text-color);
}

.join-call {
    font-size: clamp(1.5rem, 3.5vw, 3rem);
    font-weight: 500;
}

.joined-student-status {
    display: flex;
    align-items: baseline;
}

.joined-student-status-counter {
    font-size: clamp(1.8rem, 4vw, 3.5rem);
    color: var(--system-color);
    font-weight: 500;
}

.joined-student-status-text {
    font-size: clamp(1rem, 1.5vw, 1.4rem);
    padding-left: 1vw;
}

.join-page {
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 3fr);
    gap: 24px;
    padding: 1vw 0;
    min-height: 0;
}

.student-column {
    display: flex;
    flex-direction: column;
    gap: 16px;
    min-height: 0;
}

@media (max-width: 64rem) {
    .main {
        height: auto;
        min-height: 100dvh;
        overflow: visible;
        padding: 12px 16px 24px;
    }

    .join-page {
        grid-template-columns: minmax(0, 1fr);
    }

    .student-column :deep(.student-list) {
        max-height: 45vh;
    }
}
</style>