import { useState, useEffect } from 'react'
import TodoContext from './TodoContext'

const TODOS = 'todos'

export function ToDoProvider({ children }) {

    const savedTodos = localStorage.getItem(TODOS)

    const [todos, setTodos] = useState(savedTodos ? JSON.parse(savedTodos) : [])

    useEffect(() => {
        localStorage.setItem(TODOS, JSON.stringify(todos))
    }, [todos])


    const addTodo = (formData) => {
        const description = formData.get('description')
        setTodos(prevState => {
            const maxId = prevState.length > 0 
            ? Math.max(...prevState.map(t => t.id)) 
            : 0;
            
            const todo = {
                id: maxId + 1,
                description,
                completed: false,
                createdAt: new Date().toISOString()
            }
            return [...prevState, todo]
        })
    }

    const toggleTodoCompleted = (todo) => {
        setTodos(prevState => {
            return prevState.map(t => {
                if (t.id == todo.id) {
                    return {
                        ...t,
                        completed: !t.completed
                    }
                }
                return t
            })
        })
    }

    const deleteTodo = (todo) => {
        setTodos(prevState => {
            return prevState.filter(t => t.id != todo.id)
        })
    }
    return (
        <TodoContext
            value={{
                todos,
                addTodo,
                toggleTodoCompleted,
                deleteTodo

            }}
        >
            {children}

        </TodoContext>
    )

}