import React from 'react'
import { useApp } from '../../context/AppContext'
import Toast from './Toast'
import './ToastContainer.css'

const ToastContainer = () => {
  const { toasts, removeToast } = useApp()

  return (
    <div className="toast-container">
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  )
}

export default ToastContainer

