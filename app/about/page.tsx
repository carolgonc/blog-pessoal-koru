// app/about/page.tsx
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="prose lg:prose-xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Sobre Mim</h1>
      <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
      <p className="text-lg text-gray-700">
        Meu nome é Caroliny Gonçalves, tenho 27 anos e quero me tornar uma grande Desenvolvedora. 
        Meu amor por tecnologia começou cedo, mas a vontade de levar isso como uma profissão nasceu em 2024, a primeira vez que abri um terminal e rodei meu primeiro código foi como se algo tivesse encaixado finalmente na minha mente, e eu soube imediatamente que queria trabalhar com isso.
        Além da tecnologia gosto muito de ler, todo tipo de ficção em que o mundo pareça mágico, estranho e muito divertido! Gosto muito de livros "comuns" e mangás, meu mangá favorito é "Nana". Amo assistir filmes e animes, e segue a mesma linha dos livros e é mais empolgante ainda pra mim poder ver toda a magia materializada! Sou apaixonada por música e amo cantar! E por último, mas não menos importante, amo estar com meus amigos e familiares compartilhando bons momentos. Espero que tenha gostado de me conhecer! :p <em></em>
      </p>
      </div>
      <h2 className="text-2xl font-semibold mt-8 mb-2">Contato e Redes Sociais</h2>
      <div className="flex space-x-4">
        <Link 
          href="https://www.linkedin.com/in/caroliny-gon%C3%A7alves/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-6 py-3 bg-[#a53860] text-white font-semibold rounded-full shadow-md hover:bg-[#da627d] transition-colors duration-200"
        >
          LinkedIn
        </Link>

        <Link 
          href="https://github.com/carolgonc" 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-6 py-3 bg-[#a53860] text-white font-semibold rounded-full shadow-md hover:bg-[#da627d] transition-colors duration-200"
        >
          GitHub
        </Link>
      </div>
    </div>
  );
}