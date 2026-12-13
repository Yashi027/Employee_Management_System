import React, { useCallback, useState } from 'react'

const Attendance = () => {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [isDeleted, setIsDeleted] = useState(false)

  const fetchData = useCallback(async () => {
    
  },[])
  return (
    <div>Attendance</div>
  )
}

export default Attendance