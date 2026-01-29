import React from 'react'

interface SetupScreenProps {
  onCreateRoom: (name: string) => void
  onJoinRoom: (name: string, code: string) => void
  error?: string
}

export const SetupScreen: React.FC<SetupScreenProps> = ({ onCreateRoom, onJoinRoom, error }) => {
  const [userName, setUserName] = React.useState('')
  const [roomCode, setRoomCode] = React.useState('')

  const handleCreate = () => {
    onCreateRoom(userName)
  }

  const handleJoin = () => {
    onJoinRoom(userName, roomCode)
  }

  return (
    <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative z-10 animate-fade-in-up">
      {error && (
        <div className="bg-red-100 text-danger px-3 py-3 rounded-lg mb-4 text-sm text-center border border-red-200">
          {error}
        </div>
      )}

      <div className="mb-5">
        <label htmlFor="userName" className="block text-text-dark font-bold mb-2 text-sm">
          👤 Ton nom
        </label>
        <input
          type="text"
          id="userName"
          placeholder="p.ex. Lena"
          maxLength={12}
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          autoComplete="off"
          className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl text-base font-poppins transition-all focus:outline-none focus:border-primary focus:bg-white focus:shadow-lg focus:ring-4 focus:ring-primary focus:ring-opacity-10 bg-gray-100"
        />
      </div>

      <button
        onClick={handleCreate}
        disabled={!userName}
        className="w-full py-4 rounded-xl border-none font-bold text-base cursor-pointer transition-all font-poppins mb-2 bg-primary text-white shadow-lg hover:bg-primary-dark hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
      >
        ✨ Créer un salon
      </button>

      <div className="flex items-center text-center my-6 text-text-light text-xs uppercase tracking-widest">
        <div className="flex-1 border-b border-gray-300"></div>
        <span className="px-4 font-bold">ou</span>
        <div className="flex-1 border-b border-gray-300"></div>
      </div>

      <div className="mb-5">
        <label htmlFor="roomInput" className="block text-text-dark font-bold mb-2 text-sm">
          🔑 Code du salon
        </label>
        <input
          type="number"
          id="roomInput"
          placeholder="1234"
          maxLength={4}
          value={roomCode}
          onChange={(e) => setRoomCode(e.target.value.slice(0, 4))}
          className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl text-base font-poppins transition-all focus:outline-none focus:border-accent focus:bg-white focus:shadow-lg focus:ring-4 focus:ring-accent focus:ring-opacity-10 bg-gray-100"
        />
      </div>

      <button
        onClick={handleJoin}
        disabled={!userName || roomCode.length !== 4}
        className="w-full py-4 rounded-xl border-none font-bold text-base cursor-pointer transition-all font-poppins bg-accent text-white shadow-lg hover:bg-accent-dark hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
      >
        🚀 Rejoindre
      </button>
    </div>
  )
}
