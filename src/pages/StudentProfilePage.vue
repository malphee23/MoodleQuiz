<script setup>
import { useStudentStore } from '@/stores/studentStore';
import QuizHeader from '@/components/QuizHeader.vue';
import StudentSelectList from '@/components/StudentSelectList.vue';
import { useRouter } from 'vue-router';

const studentStore = useStudentStore()

const router = useRouter()

</script>

<template>
    <div>
        <quiz-header :test-name="studentStore.testName"></quiz-header>
        <div class="page-body">
            <div class="page-topic">
                Представьтесь
            </div>
            <student-select-list></student-select-list>
            <my-button class="accept-button"
                @click="$router.push('/session/' + studentStore.testId + '/lobby')">Подтвердить</my-button>
        </div>
    </div>
</template>

<style scoped>
.page-body {
    padding-top: 20px;
}

.page-topic {
    color: var(--text-color);
    font-size: 2rem;
    padding-bottom: 10px;
}

.accept-button {
    padding-top: 10px;
}
</style>