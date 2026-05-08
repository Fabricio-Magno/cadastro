     $(document).ready(function () { 
            $('#carosel-imagens').slick({ /* aqui a gente fala que o elemento que tem o id carosel-imagens, ele vai ser um slick, ou seja, um carrosel de imagens, e aqui a gente fala as configuracoes do slick, como por exemplo, o autoplay, que é pra ele passar as imagens automaticamente, sem precisar clicar em nada */
                autoplay: true,
            });

            $('.menu-hamburguer').click(function(){ /* quando clicar no menu hamburguer, o menu vai aparecer, e quando clicar de novo, o menu vai desaparecer, entao a gente tem que usar o toggle pra mostrar e esconder o menu */
                $('nav').slideToggle(); /* aqui a gente fala que o nav é o elemento que vai aparecer e desaparecer, entao quando clicar no menu hamburguer, o nav vai aparecer ou desaparecer */
            });

            $('#telefone').mask('(00) 00000-0000'); /* aqui a gente fala que o campo telefone, ele vai ter uma mascara, ou seja, ele vai formatar o numero de telefone, entao quando o usuario digitar o numero de telefone, ele vai formatar automaticamente pra ficar no formato (00) 00000-0000 */ 

            $('form').validate({
                rules:{ /*rules sao as regras de validação para o form*/
                    nome: {
                        required: true
                    },
                    telefone: {
                        required: true
                    },
                    email: {
                        required: true,
                        email: true
                    },
                    veiculoInteresse: {
                        required: true
                    },
                    mensagem: {
                        required: true
                    },
                    messages:{
                        nome: 'Por favor, insira seu nome'
                    },

                    submitHandler: function(form){ /* aqui a gente fala que quando o form for enviado, ele vai mostrar um alert dizendo que o form foi enviado com sucesso, e depois ele vai limpar o form */
                        alert('Formulário enviado com sucesso!')
                        form.reset()
                    },
                    invalidHandler: function(evento, validator) { /* aqui a gente fala que quando o form for enviado, mas tiver algum campo invalido, ele vai mostrar um alert dizendo que o form tem campos invalidos, e ele vai mostrar quais campos estao invalidos */
                        let camposIncorretos = validator.numberOfInvalids();
                        console.log(camposIncorretos);
                        if (camposIncorretos) {
                            alert(`O formulário tem ${camposIncorretos} campo(s) incorreto(s). Por favor, verifique e tente novamente.`);
                        }
                    }
                }
                })
            })

            $('.lista-veiculos button').click(function() {
                const destino = $('contato');
                const nomeVeiculo = $(this).parent().find('h3').text(); /* aqui a gente fala que quando clicar no botao de cada veiculo, ele vai mostrar um alert com o nome do veiculo, entao a gente pega o elemento pai do botao, que é a div com a classe lista-veiculos, e depois a gente procura o elemento h3 dentro dessa div, e pega o texto desse elemento h3, que é o nome do veiculo, e mostra no alert */

                $('#veiculos-interesse').val(nomeVeiculo); /* aqui a gente fala que quando clicar no botao de cada veiculo, ele vai preencher o campo veiculoInteresse do form com o nome do veiculo, entao a gente pega o elemento com o id veiculoInteresse, que é o campo do form, e a gente seta o valor desse campo com o nome do veiculo que a gente pegou no passo anterior */


                $('html').animate({
                    scrollTop: destino.offset().top
                }, 1000 /* é a duração da animação */); /* offset é a distancia do topo da pagina ate o elemento contato, entao quando clicar no botao de cada veiculo, ele vai rolar a pagina ate o elemento contato, e o tempo que ele vai levar pra rolar a pagina é de 1000 milissegundos, ou seja, 1 segundo */
            })
