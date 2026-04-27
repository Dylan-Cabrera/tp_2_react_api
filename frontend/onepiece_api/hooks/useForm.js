import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export const useForm = (initialValue) => {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialValue)
  const {username} = form

  const handleChange = (event) => {
    const {name, value} = event.target
    setForm({...form,
      [name]: value}
    )
  }

  const handleReset = () => {
    setForm(initialValue)
  }

   const handleSubmit = (event, onLogin) => {
     event.preventDefault()
     if(onLogin !== null) {
       console.log("hai esta aca")
       onLogin(username)
       localStorage.setItem("isLogged", "true");
      }
      navigate("/home")
      handleReset()
  }



  return {form, handleChange, handleSubmit, handleReset}
}