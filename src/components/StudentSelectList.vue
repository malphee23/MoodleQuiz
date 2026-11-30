<script setup>
import { useStudentStore } from '@/stores/studentStore'
import { ref, computed } from 'vue'

const studentStore = useStudentStore()

const selectedGroup = ref('')
const selectedStudent = ref(null)

const availableStudents = computed(() => {
    return studentStore.notConnectedStudent.filter(
        student => student.group === selectedGroup.value
    )
})
</script>

<template>
    <div>
        <div class="group-topic">
            Группа
        </div>
        <my-select v-model="selectedGroup" :options="studentStore.groups"></my-select>

        <div class="name-topic">
            Имя
        </div>
        <my-card class="student-select-list">
            <div v-if="selectedGroup === ''" class="no-group">
                Выберите учебную группу
            </div>
            <my-select-item v-else v-for="student in availableStudents" :value="student.num" v-model="selectedStudent"
                class="available-students">
                {{ student.name }}
            </my-select-item>

        </my-card>
    </div>
</template>

<style scoped>
.available-students {
    color: var(--text-color);
}

.no-group {
    color: var(--text-error-color);
}

.group-topic {
    color: var(--text-color);
    padding: 10px 0;
}

.name-topic {
    color: var(--text-color);
    padding: 10px 0;
}

.student-select-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 15px;
}
</style>