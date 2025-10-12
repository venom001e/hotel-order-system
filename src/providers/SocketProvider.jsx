"use client"

import { createContext, useContext, useEffect, useState } from 'react'
import io from 'socket.io-client'

const SocketContext = createContext()

export const useSocket = () => {
  const context = useContext(SocketContext)
  return context?.socket || null
}

export const useSocketContext = () => {
  const context = useContext(SocketContext)
  if (!context) {
    return {
      socket: null,
      isConnected: false,
      notifications: [],
      removeNotification: () => {},
      clearNotifications: () => {}
    }
  }
  return context
}

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null)
  const [isConnected, setIsConnected] = useState(false)
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    const newSocket = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3000')

    newSocket.on('connect', () => {
      setIsConnected(true)
    })

    newSocket.on('disconnect', () => {
      setIsConnected(false)
    })

    newSocket.on('notification', (notification) => {
      setNotifications(prev => [notification, ...prev])
    })

    setSocket(newSocket)

    return () => {
      newSocket.close()
    }
  }, [])

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const clearNotifications = () => {
    setNotifications([])
  }

  const value = {
    socket,
    isConnected,
    notifications,
    removeNotification,
    clearNotifications
  }

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  )
}
