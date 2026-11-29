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
            <div>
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

.logo {
    color: var(--system-color);
    font-size: 1.5rem;
}

.quiz-number {
    color: var(--text-color);

}

.top-section {
    display: flex;
    justify-content: space-between;
    color: var(--text-color);
    align-items: baseline;
}

.join-call {
    font-size: 4vw;
}

.joined-student-status {
    display: flex;
    align-items: baseline;
}

.joined-student-status-counter {
    font-size: 5vw;
    color: var(--system-color);
}

.joined-student-status-text {
    font-size: 2vw;
    padding-left: 1vw;
}

.join-page {
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 3fr);
    gap: 24px;
    padding: 1vw 0;
}

@media (max-width: 64rem) {
    .join-page {
        grid-template-columns: minmax(0, 1fr);
    }
}
</style>