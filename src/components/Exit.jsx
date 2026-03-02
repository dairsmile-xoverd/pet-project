import { Button, Modal } from 'react-bootstrap'

const Exit = ({ show, handleClose, handleLogout }) => {
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Подтвердите выход</Modal.Title>
      </Modal.Header>
      <Modal.Body>Вы действительно хотите выйти?</Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Отмена
        </Button>
        <Button variant="primary" onClick={handleLogout}>
          Выйти
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default Exit
