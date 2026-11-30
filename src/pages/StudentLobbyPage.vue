<script setup>
import { useStudentStore } from '@/stores/studentStore';
import TestStatusBlock from '@/components/TestStatusBlock.vue';
import StudentJoinList from '@/components/StudentJoinList.vue';
import QuizHeader from '@/components/QuizHeader.vue';

import { useRoute } from 'vue-router';

const studentStore = useStudentStore()

</script>

<template>
    <div>
        <quiz-header :test-name="studentStore.testName"></quiz-header>
        <div class="page-body">
            <test-status-block class="test-status-block"></test-status-block>
            <student-join-list :students="studentStore.students" class="student-join-list"></student-join-list>
        </div>

    </div>
</template>

<style scoped>
.page-body {
    display: flex;
    flex-direction: column;
    height: 100dvh;
}

.test-status-block {
    padding: 10px 0;
}

.student-join-list {
    flex: 1;
}
</style>