import RedEnvelopeButton from './components/RedEnvelopeButton'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 via-yellow-500 to-red-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-lg w-full text-center">
        <h1 className="text-6xl font-bold text-red-600 mb-6">币安红包</h1>
        <p className="text-gray-700 text-xl mb-10">
          每小时开抢一次<br />
          持有 ≥ 10,000 BNBRED 即可参与
        </p>
        <RedEnvelopeButton />
      </div>
    </div>
  )
}

export default App