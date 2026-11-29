<script setup>
import { useStudentStore } from '@/stores/studentStore';
import QuizHeader from '@/components/QuizHeader.vue';
import StudentSelectList from '@/components/StudentSelectList.vue';

const studentStore = useStudentStore()

</script>

<template>
    <div>
        <quiz-header :test-name="studentStore.testName"></quiz-header>
        <div class="page-body">
            <student-select-list></student-select-list>
        </div>
    </div>
</template>

<style scoped>
.page-body {
    padding-top: 20px;
}
</style>