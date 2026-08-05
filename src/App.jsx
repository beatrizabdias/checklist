import { useState, use } from 'react'
import { ChecklistsWrapper } from "./components/ChecklistsWrapper"
import { Container } from "./components/Container"
import { FabButton } from "./components/FabButton"
import { Footer } from "./components/Footer"
import { Header } from "./components/Header"
import { Heading } from "./components/Heading"
import { IconPlus, IconSchool } from "./components/icons"
import { Dialog } from "./components/Dialog"
import { Button } from "./components/Button"
import { ToDoForm } from "./components/ToDoForm"
import { ToDoGroup } from "./components/ToDoGroup"
import TodoContext from "./components/ToDoProvider/TodoContext"


function App() {
  const [showDialog, setShowDialog] = useState(false)
  const { todos, addTodo } = use(TodoContext)

  const toggleDialog = () => {
    setShowDialog(!showDialog)
  }

  const handleFormSubmit = (FormData) => {
    addTodo(FormData)
    toggleDialog()

  }

  return (
    <main>
      <Container>
        <Header>
          <Heading>
            <IconSchool /> Plano de estudos
          </Heading>
        </Header>
        <ChecklistsWrapper>
          <ToDoGroup
            heading="Para estudar"
            items={todos.filter(t => !t.completed)}
          />
          <ToDoGroup
            heading="Concluído"
            items={todos.filter(t => t.completed)}
          />
          <Footer>
            <Dialog isOpen={showDialog} onClose={toggleDialog}>
              <ToDoForm onSubmit={handleFormSubmit} />
            </Dialog>
            <FabButton onClick={toggleDialog}>
              <IconPlus />
            </FabButton>
          </Footer>
        </ChecklistsWrapper>
      </Container>
    </main>
  )
}

export default App
