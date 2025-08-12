import "./styles.css"

import loginImage from "./assets/logo.svg"

function MyButton() {
  return (
    <button className="botao">Cadastrar</button>
  );
}

function Form() {
  return (
    <form className="formulario">
      <div className="formulario-img">
        <img src={loginImage} alt="" srcset="" />
      </div>
      <label for="email">E-mail</label>
      <input type="email" name="" id="" />

      <label for="senha">Senha</label>
      <input type="password" id="" name=""></input>
      <MyButton />
    </form>
  )
}

function App() {

  return (
    <div>
      <Form />
    </div>
  );
}

export default App