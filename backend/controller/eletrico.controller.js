const Eletrico = require('../models/Eletrico')

const cadastrar = async (req, res) => {

    const valores = req.body
    console.log(valores)

    let precoFinal = 0.0

    if (valores.tipo === 'patinete') {

        precoFinal = valores.precoCusto * 1.12
    } else if (valores.tipo === 'scooter') {

        precoFinal = valores.precoCusto * 1.22
    } else if (valores.tipo === 'moto') {

        precoFinal = valores.precoCusto * 1.28
    }

    const valores2 = {

        nome: valores.nome,
        marca: valores.marca,
        tipo: valores.tipo,
        ano: valores.ano,
        precoCusto: valores.precoCusto,
        precoFinal: precoFinal
    }


    try {
        await Eletrico.create(valores2)
        res.status(200).json({ message: 'Dados Cadastrados com Sucesso!' })
    } catch (err) {
        res.status(500).json({ message: 'Falha ao Cadastrar seus Dados.' })
        console.error('Falha ao Cadastrar seus Dados.', err)
    }

}

module.exports = { cadastrar }
