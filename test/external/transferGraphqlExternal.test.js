// Bibliotecas
const request = require('supertest');
const { expect } = require('chai');

// Testes para a Mutation GraphQL de Transferências
const graphqlUrl = 'http://localhost:4000/graphql';

describe('GraphQL Mutation: createTransfer', () => {
    let token;
    beforeEach(async () => {
        // Login para obter token JWT
        const loginMutation = {
            query: `mutation Login($username: String!, $password: String!) {\n  loginUser(username: $username, password: $password) {\n    token\n    user { username }\n  }\n}`,
            variables: { username: 'danilo', password: '654321' }
        };
        const res = await request(graphqlUrl)
            .post('/')
            .send(loginMutation);
        token = res.body.data.loginUser.token;
    });

    it('a) Transferência com sucesso', async () => {
        const mutation = {
            query: `mutation {\n  createTransfer(from: \"danilo\", to: \"jose\", value: 100) {\n    from\n    to\n    value\n    date\n  }\n}`
        };
        const res = await request(graphqlUrl)
            .post('/')
            .set('Authorization', `Bearer ${token}`)
            .send(mutation);
        expect(res.status).to.equal(200);
        expect(res.body.data.createTransfer).to.include({ from: 'danilo', to: 'jose', value: 100 });
        expect(res.body.data.createTransfer).to.have.property('date');
    });

    it('b) Sem saldo disponível para transferência', async () => {
        const mutation = {
            query: `mutation {\n  createTransfer(from: \"danilo\", to: \"jose\", value: 20000) {\n    from\n    to\n    value\n    date\n  }\n}`
        };
        const res = await request(graphqlUrl)
            .post('/')
            .set('Authorization', `Bearer ${token}`)
            .send(mutation);
        expect(res.status).to.equal(200);
        expect(res.body.errors).to.be.an('array');
        expect(res.body.errors[0].message).to.match(/saldo/i);
    });

    it('c) Token de autenticação não informado', async () => {
        const mutation = {
            query: `mutation {\n  createTransfer(from: \"danilo\", to: \"jose\", value: 100) {\n    from\n    to\n    value\n    date\n  }\n}`
        };
        const res = await request(graphqlUrl)
            .post('/')
            .send(mutation);
    expect(res.status).to.equal(200);
    expect(res.body.errors).to.be.an('array');
    expect(res.body.errors[0].message).to.equal('Autenticação obrigatória');
    });
});
