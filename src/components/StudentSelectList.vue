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
        <my-select v-model="selectedGroup" :options="studentStore.groups"></my-select>

        <my-card class="student-select-list">
            <my-select-item v-for="student in availableStudents" :value="student.num" v-model="selectedStudent" class="available-students">
                {{ student.name }}
            </my-select-item>
        </my-card>
    </div>
</template>

<style scoped>
.available-students {
    color: var(--text-color);
}

.student-select-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 15px;
    margin-top: 10px;
}
</style>