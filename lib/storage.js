let tasks = [
  { id: 101, content: 'مراجعة الكود', done: false },
  { id: 102, content: 'كتابة التوثيق', done: true },
  { id: 103, content: 'اختبار التطبيق', done: false },
];

let counter = 104;

export const getAllTasks = () => tasks;

export const getTaskById = (taskId) => {
  return tasks.find(t => t.id === Number(taskId));
};

export const createTask = (data) => {
  const newTask = {
    id: counter++,
    content: data.content,
    done: false,
  };
  tasks.push(newTask);
  return newTask;
};

export const modifyTask = (taskId, changes) => {
  const idx = tasks.findIndex(t => t.id === Number(taskId));
  if (idx === -1) return null;
  
  tasks[idx] = { ...tasks[idx], ...changes };
  return tasks[idx];
};

export const removeTask = (taskId) => {
  const idx = tasks.findIndex(t => t.id === Number(taskId));
  if (idx === -1) return false;
  
  tasks.splice(idx, 1);
  return true;
};