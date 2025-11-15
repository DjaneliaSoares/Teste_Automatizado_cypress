describe('Teste de Login Cenários Posítivos ', () => {



  beforeEach( function () {
    cy.fixture('user').as('user')   
  })

 it('fazer login com credenciais válidas ', function () {
    cy.viewport(1300, 900);
    cy.visit('https://djaneliasoares.github.io/QA-Monitor/')

    cy.get("input[id='email']").type(this.user.admin.email)
    cy.get("input[id='password']").type(this.user.admin.password)
    cy.contains('button','Entrar').click()

    cy.url().should('include', '/dashboard')
  })

  
// Cenários Negativos de Login

 describe('Cenários Negativos de Login', () => {

  beforeEach(() => {
    cy.visit('https://djaneliasoares.github.io/QA-Monitor/')
  })

  // 1. Email em formato inválido
  it('Não deve permitir login com email no formato inválido', () => {
    cy.get("#email").type("teste@com")
    cy.get("#password").type("Senha123")
    cy.contains('button', 'Entrar').click()

    cy.contains("Formato de email inválido.").should('be.visible')
  })

  // 2. Senha com menos de 8 caracteres
  it('Não deve permitir login com senha menor que 8 caracteres', () =>{
    cy.get("#email").type("usuario@exemplo.com")
    cy.get("#password").type("12345")
    cy.contains('button', 'Entrar').click()

    cy.contains("A senha deve ter pelo menos 8 caracteres.").should('be.visible')
  })

  // 3. Email vazio e senha preenchida
  it('Não deve permitir login com email vazio', () => {
    cy.get("#password").type("Senha123")
    cy.contains('button', 'Entrar').click()

    cy.contains("O email é obrigatório.").should('be.visible')
  })

  // 4. Senha vazia e email preenchido
  it('Não deve permitir login com senha vazia', () => {
    cy.get("#email").type("usuario@test.com")
    cy.contains('button', 'Entrar').click()

    cy.contains("A senha é obrigatória.").should('be.visible')
  })

 // 5. Ambos os campos vazios
  it('Não deve permitir login com ambos os campos vazios', () => {
    cy.contains('button', 'Entrar').click()

    cy.contains("Por favor, preencha o email e a senha.").should('be.visible')
    
  })

  // 6. Email correto + senha incorreta
  it('Não deve permitir login com senha incorreta', () => {
    cy.get("#email").type("usuario@exemplo.com")
    cy.get("#password").type("SenhaErrada")
    cy.contains('button', 'Entrar').click()

    cy.contains("Email ou senha inválidos").should('be.visible')
  })

  // 7. Email não cadastrado
  it('Não deve permitir login com email não cadastrado', () => {
    cy.get("#email").type("naoexiste@test.com")
    cy.get("#password").type("senhaValida123")
    cy.contains('button', 'Entrar').click()

    cy.contains("Email ou senha inválidos.").should('be.visible')
  })

  // 8. Espaços em branco nos campos
  it('Não deve permitir login com espaços em branco', () => {
    cy.get("#email").type("     ")
    cy.get("#password").type("     ")
    cy.contains('button', 'Entrar').click()

    cy.contains("Por favor, preencha o email e a senha.").should('be.visible')
    
  })

})

    
})