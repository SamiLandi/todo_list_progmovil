import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useTasks } from '../state/useTasks';
import TaskInput from '../components/TaskInput';
import type { Task } from '../models/Task';

const HomeScreen = () => {
  const { tasks, addTask, deleteTask } = useTasks();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis tareas</Text>

      <TaskInput onAdd={addTask} />

      <FlatList<Task>
        data={tasks}
        keyExtractor={(item) => item.id} 
        renderItem={({ item }) => (
          <View style={styles.taskitemns}>
            <Text style={styles.tasktext}>{item.title}</Text>
            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Text style={styles.delete}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No hay tareas todavía</Text>}
        contentContainerStyle={tasks.length === 0 ? { flex: 1, justifyContent: 'center' } : styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  listContent: {
    paddingTop: 12,
    paddingBottom: 24,
  },
  itemRow: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  taskitemns: {
    backgroundColor: '#F3F4F6',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    borderColor: '#E5E7EB',
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tasktext: {
    fontSize: 16,
    color: '#111827',
  },
  delete: {
    color: '#EF4444',
  },
  emptyText: {
    textAlign: 'center',
    color: '#111827',
    fontSize: 16,
    opacity: 0.7,
  },
});
