import { useState } from 'react'
import viteLogo from '/vite.svg'
import './index.css'

function App() {


  return (
    <>
        <div className ="main flex flex-col max-w-sm m-auto ">
        <div id="logo" className ="flex flex-col text-center mt-24 mb-12">
            <object className ="pl-4" data="src/assets/nova logo.svg" height="100"></object> 
                <h1 className ="font-semibold text-4xl spicy-rice-regular">ContePizza</h1>
                <small className ="spicy-rice-regular text-sm">Amasse no rodízio da melhor forma!</small>
        </div>
        <div>
            <form>
                <label for="search" className ="mb-2 text-sm font-medium text-gray-900 sr-only">Adicionar</label>
                <div className ="relative w-4/5 m-auto">
                    <input type="text" id="nome"
                        className ="block w-full py-4 ps-4 text-sm text-gray-900 border border-gray-400 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Digite o nome" required />
                    <button type="button" onclick="addContador()" id="addbutton"
                        className ="text-white absolute end-2.5 bottom-2.5 bg-blue-600 hover:cursor-pointer hover:bg-blue-800 focus:ring-4 focus:outline-none font-medium rounded-lg text-sm px-4 py-2">Adicionar</button>
                </div>
            </form>
        </div>
    </div>
    </>
  )
}

export default App
