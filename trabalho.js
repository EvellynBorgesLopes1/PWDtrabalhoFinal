
//USUARIOSS
async function buscarUsuarios() {

    const dados = localStorage.getItem("usuarios");

    if (dados !== null) {
        const usuarios = JSON.parse(dados)
        return usuarios;
    } else {

        const resposta = await fetch('https://jsonplaceholder.typicode.com/users');

        const usuarios = await resposta.json();

        const dados = JSON.stringify(usuarios);

        localStorage.setItem("usuarios", dados);

        return usuarios;

    }

}


//POSTSSS
async function buscarPosts() {

    const dados = localStorage.getItem("posts");

    if (dados !== null) {
        const posts = JSON.parse(dados);
        return posts;
    } else {
        const resposta = await fetch('https://jsonplaceholder.typicode.com/posts');

        const posts = await resposta.json();

        const dados = JSON.stringify(posts);
        localStorage.setItem("posts", dados);

        return posts;
    }
}



//COMENTARIOSSS
async function buscarComentarios() {

    const dados = localStorage.getItem("comentarios");

    if (dados !== null) {
        const comentarios = JSON.parse(dados);
        return comentarios;
    } else {
        const resposta = await fetch('https://jsonplaceholder.typicode.com/comments');

        const comentarios = await resposta.json();

        const dados = JSON.stringify(comentarios);
        localStorage.setItem("comentarios", dados);

        return comentarios;

    }
}





//  Funcao principal
async function main() {
    //funcoes acima
    const usuarios = await buscarUsuarios();
    const posts = await buscarPosts();
    const comentarios = await buscarComentarios();

    // POSTSS
    let paginaAtual = "posts";
    const tituloPagina = document.getElementById("tituloPagina");

    const publicacoes = posts.map(function (publicacao) {

        const div = document.createElement("div");
        div.className = "publicacoes";

        const autores = usuarios.filter(function (usuario) {
            return usuario.id === publicacao.userId;
        })
        
        const nomeAutor = document.createElement("p");
        nomeAutor.textContent = autores[0].name;

        const perfil = document.createElement("div");
        perfil.className = "perfil";

        const foto = document.createElement("img");
        foto.src = "imagens/" + autores[0].id + ".png";
        foto.className = "fotoPerfil";

        const corpoPosts = document.createElement("p")
        corpoPosts.textContent = publicacao.body;

        const titulo = document.createElement("h3");
        titulo.textContent = publicacao.title;


        perfil.appendChild(foto)
        perfil.appendChild(nomeAutor);
        div.appendChild(perfil)
        div.appendChild(titulo);
        div.appendChild(corpoPosts);

        div.addEventListener("click", function () {
            tituloPagina.textContent = "Detalhes da publicação";
            secao.style.display = "none";
            const comentariosPost = comentarios.filter(function (comentario) {
                return comentario.postId === publicacao.id;
            });


            const conteudos = comentariosPost.map(function (conteudo) {
                const p = document.createElement("p");
                p.className = "comentario";
                p.textContent = conteudo.body;

                return p;
            })
            const secao2 = document.getElementById("detalhes")

            secao2.innerHTML = ""
            secao4.innerHTML = "";

            const perfilDetalhes = document.createElement("div");
            perfilDetalhes.className = "perfil";

            const fotoDetalhes = document.createElement("img");
            fotoDetalhes.src = "imagens/" + autores[0].id + ".png";
            fotoDetalhes.className = "fotoPerfil";

            const detalhesAutor = document.createElement("p");
            detalhesAutor.textContent = autores[0].name;

            const titulo2 = document.createElement("h2");
            titulo2.textContent = publicacao.title;

            const corpoDetalhes = document.createElement("p")
            corpoDetalhes.textContent = publicacao.body;
            
            perfilDetalhes.appendChild(fotoDetalhes);
            perfilDetalhes.appendChild(detalhesAutor);

            secao2.appendChild(perfilDetalhes);
            secao2.appendChild(titulo2);
            secao2.appendChild(corpoDetalhes)

            const tituloComentarios = document.createElement("h3");
            tituloComentarios.textContent = "Comentários: " + comentariosPost.length;

            secao2.appendChild(tituloComentarios);

            for (const detalhes of conteudos) {

                secao2.appendChild(detalhes);
            }

            console.log(conteudos);

        })

        return div;
    });

    const secao = document.getElementById("posts");

    for (const item of publicacoes) {
        secao.appendChild(item);

    }




    const secao3 = document.getElementById("usuarios");
    //BOTAO USUARIO
    const botaoU = document.getElementById("botaoUsuarios");
    botaoU.addEventListener("click", function () {
        paginaAtual = "usuarios";
        tituloPagina.textContent = "Usuários";
        const secao2 = document.getElementById("detalhes")
        secao.style.display = "none";
        secao2.innerHTML = ""
        secao4.innerHTML = "";
        pesquisa.value = "";
        resultadoPesquisa.textContent = "";


        const listaUsuarios = usuarios.map(function (usuario) {
            const div = document.createElement("div");
            div.className = "Lista";

            const perfil = document.createElement("div");
            perfil.className = "perfil";
            
            
            const foto = document.createElement("img");

            foto.src = "imagens/" + usuario.id + ".png";
            foto.className = "fotoPerfil";

            const nomeUsuario = document.createElement("h3");
            nomeUsuario.textContent = usuario.name;

            const paragrafoEmail = document.createElement("p")

            paragrafoEmail.textContent = usuario.email;
            perfil.appendChild(foto);
            perfil.appendChild(nomeUsuario);

            div.appendChild(perfil);
            div.appendChild(paragrafoEmail);

            return div
        })

        secao3.innerHTML = "";

        for (const item of listaUsuarios) {
            secao3.appendChild(item);
        }

    })

    //BOTAO POSTSS
    const botaoP = document.getElementById("botaoPosts");
    botaoP.addEventListener("click", function () {
        paginaAtual = "posts";
        tituloPagina.textContent = "Publicações";

        secao.style.display = "grid"

        const secao2 = document.getElementById("detalhes")
        secao2.innerHTML = ""
        secao3.innerHTML = "";
        secao4.innerHTML = "";

        pesquisa.value = "";
        secao.innerHTML = "";
        resultadoPesquisa.textContent = "";

        for (const item of publicacoes) {

            secao.appendChild(item);

        }
    })

    console.log(usuarios);
    console.log(posts);
    console.log(comentarios);



    const secao4 = document.getElementById("inicio")

 // BOTAO INICIO
    const botaoI = document.getElementById("botaoInicio");
    botaoI.addEventListener("click", function () {
        paginaAtual = "inicio";
        tituloPagina.textContent = "início";

        const secao2 = document.getElementById("detalhes")
        secao.style.display = "none";
        secao2.innerHTML = "";
        secao3.innerHTML = "";
        secao4.innerHTML = "";
        pesquisa.value = "";
        resultadoPesquisa.textContent = "";

        const qtdUsuarios = usuarios.length;
        const qtdPosts = posts.length;
        const qtdComentarios = comentarios.length;

        const textoUsuarios = document.createElement("p");

        textoUsuarios.textContent = "Usuários: " + qtdUsuarios;

        secao4.appendChild(textoUsuarios);

        const textoPosts = document.createElement("p");

        textoPosts.textContent = "Posts: " + qtdPosts;

        secao4.appendChild(textoPosts);

        const textoComentarios = document.createElement("p");

        textoComentarios.textContent = "Comentários: " + qtdComentarios;

        secao4.appendChild(textoComentarios);

        console.log(qtdUsuarios)
        textoUsuarios.className = "estatistica";
        console.log(qtdPosts)
        textoPosts.className = "estatistica";
        console.log(qtdComentarios)
        textoComentarios.className = "estatistica";

        const quantidades = [qtdUsuarios, qtdPosts, qtdComentarios];

        const total = quantidades.reduce(function (contador, quantidade) {
            return contador + quantidade
        }, 0)

        const paragrafoTotal = document.createElement("p");
        paragrafoTotal.textContent = "Total: " + total;
        secao4.appendChild(paragrafoTotal)
        paragrafoTotal.className = "total";



    })

    //BARRA DE PESQUISA
    const pesquisa = document.getElementById("pesquisa");
    const resultadoPesquisa = document.getElementById("resultadoPesquisa");
    pesquisa.addEventListener("input", function () {
        const valor = pesquisa.value;

        const usuariosFiltrados = usuarios.filter(function (usuario) {

            return usuario.name.toLowerCase().includes(valor.toLowerCase()) || usuario.email.toLowerCase().includes(valor.toLowerCase());


        });

        if (paginaAtual === "usuarios") {

            secao.style.display = "none";
            secao3.innerHTML = "";

            const listaUsuarios = usuariosFiltrados.map(function (usuario) {

                const div = document.createElement("div");
                div.className = "Lista";


                const perfil = document.createElement("div");
                perfil.className = "perfil";

                const foto = document.createElement("img");
                foto.src = "imagens/" + usuario.id + ".png";
                foto.className = "fotoPerfil";


                const nomeUsuario = document.createElement("h3");
                nomeUsuario.textContent = usuario.name;

                const paragrafoEmail = document.createElement("p")
                paragrafoEmail.textContent = usuario.email;

                perfil.appendChild(foto);
                perfil.appendChild(nomeUsuario);

                div.appendChild(perfil);
                div.appendChild(paragrafoEmail);

                return div

            })

            for (const item of listaUsuarios) {

                secao3.appendChild(item);

            }
            resultadoPesquisa.textContent = "Usuários encontrados: " + usuariosFiltrados.length;

        } else {
            
            tituloPagina.textContent = "Publicações";

            const idsUsuarios = usuariosFiltrados.map(function (usuario) {

                return usuario.id;

            });

            const postsFiltrados = posts.filter(function (publicacao) {

                return idsUsuarios.includes(publicacao.userId) || publicacao.id === Number(valor);

            });

            const qtdComentariosPosts = postsFiltrados.map(function (publicacao) {

                const comentariosPost = comentarios.filter(function (comentario) {

                    return comentario.postId === publicacao.id;

                });

                return comentariosPost.length;

            });


            const totalComentarios = qtdComentariosPosts.reduce(function (contador, quantidade) {

                return contador + quantidade;

            }, 0);

            console.log(totalComentarios);
            resultadoPesquisa.textContent = "Posts encontrados: " + postsFiltrados.length +  " | Comentários encontrados: " + totalComentarios;
            
            console.log(qtdComentariosPosts);

            console.log(postsFiltrados);

            console.log(idsUsuarios);

            secao.innerHTML = "";

            for (const item of postsFiltrados) {
                const posicao = posts.indexOf(item);

                secao.appendChild(publicacoes[posicao]);

            }

            const secao2 = document.getElementById("detalhes");
            secao2.innerHTML = ""
            secao3.innerHTML = "";
            secao4.innerHTML = "";

            secao.style.display = "grid";

        };

        console.log(usuariosFiltrados);






    });


}


main();



