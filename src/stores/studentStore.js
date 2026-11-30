import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useStudentStore = defineStore('students', () => {
  const students = ref([
    { num: 1, group: 'АСУб-23-2', name: 'Вася', connected: false },
    { num: 2, group: 'АСУб-23-2', name: 'Петя', connected: false },
    { num: 3, group: 'АСУб-23-2', name: 'Коля', connected: false },
    { num: 4, group: 'АСУб-23-2', name: 'Дима', connected: false },
    { num: 5, group: 'АСУб-23-2', name: 'Иннокентий', connected: false },
    { num: 6, group: 'АСУб-23-2', name: 'Кульбитринерий', connected: false },
    { num: 7, group: 'АСУб-23-1', name: 'Ира', connected: false },
    { num: 8, group: 'АСУб-23-1', name: 'Лера', connected: false },
    { num: 9, group: 'АСУб-23-1', name: 'Катя', connected: true },
    { num: 10, group: 'АСУб-23-1', name: 'Оля', connected: false },
    { num: 11, group: 'АСУб-23-1', name: 'Даня', connected: true },
    { num: 12, group: 'АСУб-23-1', name: 'Аня', connected: false },
    { num: 13, group: 'АСУб-23-1', name: 'Леонид', connected: false },
    { num: 14, group: 'АСУб-23-2', name: 'Денис', connected: false },
    { num: 15, group: 'АСУб-23-2', name: 'Полина', connected: false },
    { num: 16, group: 'АСУб-23-2', name: 'Апостол', connected: false },
  ])

  const testName = ref('Бинарное древо поиска')

  const testId = ref(Math.trunc(Math.random() * 100000))

  const status = ref(1) // "Ожидаем начало тестирования"

  const groups = computed(() => {
    return [...new Set(students.value.map((student) => student.group))].map((group) => ({
      value: group,
      name: group,
    }))
  })

  const connectedStudents = computed(() => {
    return students.value.filter((student) => student.connected)
  })

  const notConnectedStudent = computed(() => {
    return students.value.filter((student) => !student.connected)
  })

  return {
    students,
    testName,
    testId,
    status,
    groups,
    connectedStudents,
    notConnectedStudent,
  }
})
