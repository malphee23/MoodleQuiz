<script setup>
import QuizHeader from '@/components/QuizHeader.vue';
import { useStudentStore } from '@/stores/studentStore';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter()

const studentStore = useStudentStore()

const slotsQuantity = ref(4)
const inviteCode = ref('')
const error = ref('')

function joinQuiz() {
    if (inviteCode.value === '1111') {
        router.push('/session/' + studentStore.testId + '/profile')
    }
    else {
        error.value = "Неверный код для подключения"
    }
}
</script>

<template>
    <div class="page">
        <quiz-header :test-name="studentStore.testName"></quiz-header>

        <div class="page-body">
            <div class="page-title">
                Присоединиться к тесту
            </div>

            <div class="code-body">
                <my-card class="code-card">
                    <div class="code-call">
                        Код подключения
                    </div>

                    <my-code-input v-model="inviteCode" :slotsQuantity="slotsQuantity"></my-code-input>
                    <div class="text-under-code">
                        введите {{ slotsQuantity }} цифры
                    </div>
                    <div class="error-element" v-if="error !== ''">Введен неверный код!</div>

                    <my-button @click="joinQuiz" :disabled="inviteCode.length !== slotsQuantity">Продолжить</my-button>
                </my-card>
            </div>
        </div>

    </div>
</template>

<style scoped>
.page {
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
    padding: 0 16px 24px;
}

.page-body {
    display: flex;
    flex-direction: column;
    flex: 1;
    width: 100%;
    max-width: 500px;
    margin: 0 auto;
}

.page-title {
    color: var(--text-color);
    font-size: clamp(1.4rem, 4vw, 1.8rem);
    margin-top: clamp(24px, 5vh, 50px);
    margin-bottom: 16px;
}

.code-card {
    display: flex;
    flex-direction: column;
    align-items: stretch;

    gap: clamp(16px, 3vw, 24px);
    padding: clamp(20px, 4vw, 32px);
}

.code-body {
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex: 1;
    width: 100%;
}

.code-call {
    font-size: clamp(1.3rem, 3.5vw, 1.75rem);
    color: var(--text-color);
    text-align: center;
}

.text-under-code {
    align-self: center;
    font-size: 1rem;
    color: rgba(244, 245, 233, 0.6)
}

.error-element {
    color: var(--text-error-color);
    text-align: center;
    font-size: 1rem;
}


@media (max-height: 800px) {
    .code-body {
        position: static;
        transform: none;
        display: flex;
        flex: 1;
        align-self: center;
    }
}
</style>