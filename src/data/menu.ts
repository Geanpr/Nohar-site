export type MenuTag = 'novo' | 'top' | 'premium';

export interface MenuItem {
  name: string;
  desc?: string;
  price?: string;
  tag?: MenuTag;
  chef?: boolean;
  serves?: string;
  free?: boolean;
  bottle?: boolean;
  img?: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  desc: string;
  items: MenuItem[];
}

export interface MenuGroup {
  group: string;
  categories: MenuCategory[];
}

export const MENU: MenuGroup[] = [
  { group:'Cardápio', categories:[
    { id:'entradas', name:'Entradas', desc:'Para começar bem a experiência.', items:[
      {name:'Batatas Rústicas com Páprica', desc:'Batata já é uma delícia e no Nohar ela é quebrada de forma rústica e frita, com páprica, maionese de alho e finalizamos com cebolinha — uma combinação incrível.', price:'32,00', tag:'top', img:'/menu/IMG_BATATA.jpg'},
      {name:'Pão de Alho', desc:'Além do pão de fermentação natural, a pasta de alho é feita aqui mesmo, o que proporciona ainda mais sabor e aroma ao preparo. Crocante por fora e cremoso por dentro, é o acompanhamento queridinho nas parrillas com nosso toque.', price:'20,00', img:'/menu/IMG_PAO.jpg'},
      {name:'Croqueta do Chef', desc:'Uma pedida que você não vai se arrepender: croqueta cremosa de costela bovina defumada, muito bem temperada e empanada na farinha panko. Acompanha maionese feita na casa.', price:'51,00', chef:true, img:'/menu/IMG_CROQUETA.jpg'},
      {name:'Panceta Crocante', desc:'Panceta crocante é sinônimo de alegria. A nossa, além de crocante por fora e suculenta por dentro, vai com um toque do nosso ketchup de goiabada feito na casa. Não tem como dar errado.', price:'45,00', img:'/menu/IMG_PANCETA.jpg'},
      {name:'Carpaccio', desc:'Um prato frio clássico repleto de sabores. Por cima das finas fatias de lagarto, alcaparrões, molho de mel e mostarda, lascas de parmesão e rúcula.', price:'48,00'},
      {name:'Coalho na Parrilha', desc:'Queijo coalho tostado, crocante por fora e cremoso por dentro, finalizado com nosso clássico chimichurri.', price:'42,00', img:'/menu/IMG_COALHO.jpg'},
      {name:'Isca Mignon Nohar', desc:'180g de filé mignon envoltos no delicioso molho de gorgonzola da casa, servidos com torradas crocantes.', price:'79,00', tag:'premium', img:'/menu/IMG_ISCA.jpg'},
    ]},
    { id:'executivo', name:'Executivo', desc:'De segunda a sexta, das 11h30 às 15h00. Cada prato serve 1 pessoa.', items:[
      {name:'Nohar Saint Peter', desc:'A leveza do filé de tilápia grelhado na chapa com ervas aromáticas, acompanhado do nosso feijão caseiro, arroz branco, batata palito e um vinagrete refrescante.', price:'48,00', img:'/menu/IMG_SAINTPETER.jpg'},
      {name:'Salada Couvert Nohar', desc:'Acompanha todos os pratos. Mix vibrante de folhas sazonais com tomates selecionados e cebola roxa, harmonizados com um aromático molho pesto artesanal. A entrada ideal para despertar o paladar.', price:'0,00', free:true, img:'/menu/IMG_COUVERT.jpg'},
      {name:'Nohar Sobrecoxa', desc:'A parte mais saborosa do frango, cozida lentamente em baixa temperatura e selada na brasa para manter toda a suculência. Acompanha arroz, feijão caseiro, fritas e vinagrete.', price:'48,00'},
      {name:'Frango com Linguini ao Sugo', desc:'Frango na técnica sous vide, de textura sedosa, finalizado no fogo para o toque grelhado. Servido com massa longa al dente em molho de tomates pelados, manjericão fresco e o toque aveludado do azeite extravirgem.', price:'45,00'},
      {name:'Strogonoff de Carne', desc:'Tiras de filé mignon extremamente macias mergulhadas em um molho cremoso com champignons laminados. Acompanha arroz branco soltinho e a clássica batata palito crocante.', price:'72,00', tag:'top', img:'/menu/IMG_STROG.jpg'},
      {name:'Parmegiana de Frango', desc:'Clássico imbatível: peito de frango empanado artesanalmente, frito até dourar e coberto com molho de tomate da casa e muçarela gratinada. Servido com arroz e batatas fritas.', price:'49,00', img:'/menu/IMG_PARMEGIANA.jpg'},
      {name:'Nohar Vazio', desc:'Corte nobre e suculento de bife de vazio preparado na grelha para realçar o sabor da carne. Acompanha arroz, feijão, batatas palito e vinagrete.', price:'56,00', img:'/menu/IMG_VAZIO.jpg'},
      {name:'Nohar Filé de Frango', desc:'Filé de frango na técnica sous vide, de textura sedosa, finalizado no fogo para o toque grelhado. Servido com arroz, feijão, batatas palito e vinagrete.', price:'48,00'},
    ]},
    { id:'principais', name:'Pratos Principais', desc:'Cortes nobres na parrilla e receitas autorais. Peça indicações de acompanhamentos ao nosso garçom.', items:[
      {name:'Linguine com Camarão e Molho Branco Gratinado', desc:'Massa envolta em molho bechamel e camarões suculentos grelhados na manteiga de ervas, finalizada com mix de queijos gratinados.', price:'145,00', serves:'Serve 1', img:'/menu/IMG_LINGCAMARAO.jpg'},
      {name:'Chorizo Black Angus', desc:'300g da melhor parte do contrafilé de Black Angus, com camada suculenta de gordura que agrega aroma e sabor únicos. Acompanhamentos à parte — solicite indicações do garçom.', price:'119,00', serves:'Serve 1', img:'/menu/IMG_CHORIZOBA1.jpg'},
      {name:'Risoto de Camarão', desc:'Feito com camarões GG e um rico caldo concentrado de camarões, tomates pêra assados e parmesão, agregando coloração e sabores únicos.', price:'145,00', serves:'Serve 1', img:'/menu/IMG_RISOTOCAMARAO.jpg'},
      {name:'Parmegiana de Filé Mignon', desc:'Acompanha arroz branco e fritas.', price:'115,00', serves:'Serve 1', img:'/menu/IMG_PARMEMIGNON1.jpg'},
      {name:'Bife de Vazio com Risoto de Parmesão', desc:'Corte retirado próximo à costela bovina, grelhado com manteiga de ervas, finalizado com sal de parrilla e creme de gorgonzola, guarnido por risoto de parmesão e broto de mostarda.', price:'96,00', serves:'Serve 1', img:'/menu/IMG_VAZIORISOTO.jpg'},
      {name:'Salmão com Pesto e Risoto', desc:'Salmão envolto no nosso dryhub e grelhado, regado com pesto de manjericão, guarnido por um delicioso risoto de minitomates assados e finalizado com castanhas-do-pará tostadas.', price:'128,00', serves:'Serve 1', img:'/menu/IMG_SALMAORISOTO.jpg'},
      {name:'Cupim com Linguine', desc:'Cupim cozido em baixa temperatura no sous vide, regado com demi-glace, finalizado com brotos frescos, guarnido por linguine na manteiga de açafrão e pétalas de cebola roxa tostada na brasa.', price:'96,00', serves:'Serve 1', img:'/menu/IMG_CUPIM.jpg'},
      {name:'Chorizo Nohar com Linguini de Sálvia', desc:'Um dos carros-chefes da casa: corte selecionado de Black Angus com ótimo marmoreio, trazendo suculência e sabor. Servido com nosso linguini puxado na manteiga de sálvia.', price:'145,00', serves:'Serve 1', chef:true, img:'/menu/IMG_CHORIZOSALVIA.jpg'},
      {name:'Arroz de Costela & Assado de Tira', desc:'Arroz bomba cremoso preparado lentamente no caldo da costela, finalizado com costela desfiada e acompanhado de assado de tira grelhado. Sabor intenso, textura marcante e suculência em cada garfada.', price:'163,00', serves:'Serve 1', img:'/menu/IMG_ARROZCOSTELA.jpg'},

      {name:'T-Bone Angus Nohar com Mil Folhas de Batata', desc:'Um clássico americano no melhor estilo steakhouse: T-bone de Angus extremamente saboroso, preparado no fogo para realçar suculência e intensidade. Acompanha nosso disruptivo mil folhas de batata, crocante por fora e macio por dentro.', price:'249,00', serves:'Serve 2', img:'/menu/IMG_TBONE.jpg'},
      {name:'Parmegiana de Filé Mignon', desc:'Medalhões de mignon selecionados, finalizados com molho sugo feito na casa e gratinados com mix de queijos. Acompanha arroz branco soltinho e batata frita extrafina.', price:'209,00', serves:'Serve 2', img:'/menu/IMG_PARMEMIGNON2.jpg'},
      {name:'Chorizo Black Angus', desc:'A melhor parte do contrafilé de Black Angus, com perfeita camada de gordura que agrega aroma e sabor únicos — corte de aproximadamente 600g. Acompanhamentos à parte, solicite indicações do garçom.', price:'224,00', serves:'Serve 2', img:'/menu/IMG_CHORIZOBA2.jpg'},
      {name:'Maminha 800g', desc:'A maminha Angus é um corte muito apreciado, conhecido pela maciez e sabor intenso. Destaca-se pela qualidade superior e pelo marmoreio, que confere suculência e sabor marcante.', price:'259,00', serves:'Serve 2', img:'/menu/IMG_MAMINHA800.jpg'},
      {name:'Chorizo Nohar', desc:'Melhor parte do contrafilé de Black Angus, feito na parrilla e finalizado com flor de sal. Servido com os acompanhamentos mais pedidos: pão de alho com mix de queijos, arroz biro-biro, linguiça de costela e a farofa crocante da casa.', price:'249,00', serves:'Serve 2', img:'/menu/IMG_CHORIZONOHAR.jpg'},

      {name:'Picanha 1kg', desc:'A Picanha Angus é um corte de alta qualidade, reconhecido pela maciez, suculência e sabor marcante, com alto grau de marmoreio. Corte nobre com capa de gordura uniforme que realça o sabor durante o preparo.', price:'410,00', serves:'Serve 3'},
      {name:'Fraldinha Nohar', desc:'Corte de fraldinha grelhado na parrilla, macio e saboroso.', price:'397,00', serves:'Serve 3', img:'/menu/IMG_FRALDINHA.jpg'},

      {name:'Picanha Nohar', desc:'Com certeza a melhor picanha que você vai comer: extraída de bovinos britânicos, tem maciez única e sabor inconfundível. Acompanha nosso arroz biro-biro, pão de alho gratinado com mix de queijos e a farofa da casa.', price:'498,00', serves:'Serve 4', tag:'premium', img:'/menu/IMG_PICANHANOHAR.jpg'},
      {name:'Maminha Nohar BIG', desc:'Perfeita para compartilhar com a família: generoso corte grelhado na parrilla e finalizado com sal de parrilla. Toda essa suculência guarnida pela famosa farofa da casa, arroz biro-biro e pão de alho gratinado.', price:'449,00', serves:'Serve 4'},
    ]},
    { id:'kids', name:'Kids', desc:'Para os pequenos.', items:[
      {name:'Filé com Fritas', desc:'Iscas de filé grelhado com batata frita.', price:'39,00'},
      {name:'Nuggets Caseiros', desc:'6 nuggets crocantes com fritas.', price:'32,00'},
      {name:'Mini Burguer', desc:'Miniburguer com queijo e fritas.', price:'34,00'},
      {name:'Macarrão ao Sugo', desc:'Massa ao molho de tomate fresco.', price:'29,00'},
    ]},
    { id:'acompanhamentos', name:'Acompanhamentos', desc:'Para completar o prato.', items:[
      {name:'Batata Frita', desc:'Batatas extrafinas, crocantes por fora e macias por dentro, finalizadas com páprica defumada e alho frito.', price:'19,00', serves:'Serve 1', img:'/menu/IMG_BATATAFRITA.jpg'},
      {name:'Arroz com Brócolis', desc:'Arroz branco soltinho, puxado com brócolis na manteiga de alho.', price:'23,00', serves:'Serve 1', img:'/menu/IMG_ARROZBROCOLIS.jpg'},
      {name:'Chimichurri', desc:'O queridinho das parrillas: azeite enriquecido com ervas, alho, limão e especiarias.', price:'10,00', serves:'Serve 1', img:'/menu/IMG_CHIMICHURRI.jpg'},
      {name:'Salsa Criolla', desc:'Tradicional molho uruguaio à base de tomates tostados com cebola e ervas, regado com azeite — agrega frescor e suculência ao prato.', price:'10,00', serves:'Serve 1', img:'/menu/IMG_SALSACRIOLLA.jpg'},
      {name:'Arroz Biro-Biro', desc:'Um clássico das parrillas: arroz branco puxado com bacon, linguiça paio, ovos, cebolinha e batata palha.', price:'33,00', serves:'Serve 2', tag:'top', img:'/menu/IMG_BIROBIRO.jpg'},
      {name:'Arroz Branco', desc:'Porção de arroz branco soltinho, o clássico e querido.', price:'21,00', serves:'Serve 2', img:'/menu/IMG_ARROZBRANCO.jpg'},
      {name:'Farofa da Casa', desc:'Uma das queridas da casa: farinha panko, bacon e cebola, tudo puxado na manteiga, trazendo muita crocância e sabor.', price:'31,00', serves:'Serve 2', img:'/menu/IMG_FAROFA.jpg'},
      {name:'Purê de Batata', desc:'Feito com batatas assadas, creme de leite e manteiga.', price:'28,90', serves:'Serve 2'},
      {name:'Vinagrete', desc:'Feito à base de tomates italianos frescos, cebola roxa e citronete de limão.', price:'5,90', serves:'Serve 2', img:'/menu/IMG_VINAGRETE.jpg'},
    ]},
    { id:'saladas', name:'Saladas', desc:'Frescor e leveza.', items:[
      {name:'Salada Caesar', desc:'A clássica salada com alface americana regada com molho caesar à base de queijo, mostarda e pimenta-do-reino, finalizada com lascas de parmesão e tiras de frango grelhado.', price:'47,00', serves:'Serve 1', img:'/menu/IMG_CAESAR.jpg'},
      {name:'Salada Nohar', desc:'Deliciosa combinação de alface americana, rúcula, tomate pêra, cebola roxa, palmito, noz-pecã e gorgonzola, finalizada com citronete de limão e dill.', price:'66,00', serves:'Serve 2', img:'/menu/IMG_SALADANOHAR.jpg'},
    ]},
    { id:'sobremesa', name:'Sobremesa', desc:'Um final à altura.', items:[
      {name:'Petit Gâteau Romeu e Julieta', desc:'Petit gâteau de goiabada cremosa com sorvete de mascarpone: bolinho quente de recheio cremoso, servido com sorvete de mascarpone, combinando a doçura da goiabada com a suavidade do queijo italiano.', price:'37,00', serves:'Serve 1', img:'/menu/IMG_ROMEUJULIETA.jpg'},
      {name:'Petit Gâteau de Chocolate com Doce de Leite', desc:'Bolinho com recheio cremoso de chocolate sobre cama de doce de leite, acompanhado de crumble de baunilha feito na casa e gelato de doce de leite.', price:'39,00', serves:'Serve 1', img:'/menu/IMG_PETITCHOCOLATE.jpg'},
      {name:'Panqueca com Gelato de Baunilha Francesa', desc:'Panqueca leve e macia recheada com doce de leite argentino, servida com gelato de baunilha francesa e finalizada com castanhas tostadas.', price:'51,00', serves:'Serve 1'},
      {name:'Churritos', desc:'Taça com base de doce de leite argentino sob 6 unidades de mini churros artesanais envoltos em canela e açúcar. Não tem como resistir!', price:'39,00', serves:'Serve 2', img:'/menu/IMG_CHURRITOS.jpg'},
      {name:'Majestade de Baunilha', desc:'Sobre base de Nutella e morangos frescos laminados: cremoso gelato de baunilha francesa, chantilly, farofa de paçoca e wafer de chocolate ao leite. Uma combinação de sabores e texturas para quem ama um bom doce.', price:'59,00', serves:'Serve 2', tag:'top', img:'/menu/IMG_MAJESTADE.jpg'},
    ]},
  ]},
  { group:'Bebidas', categories:[
    { id:'sem-alcool', name:'Bebidas Sem Álcool', desc:'Sucos, refrigerantes e mais.', items:[
      {name:'Água Mineral', desc:'Com ou sem gás (500ml).', price:'7,00'},
      {name:'Refrigerante', desc:'Lata 350ml — diversos sabores.', price:'9,00'},
      {name:'Suco Natural', desc:'Laranja, abacaxi, maracujá ou limão.', price:'14,00'},
      {name:'Limonada Suíça', desc:'Limão batido com leite condensado.', price:'16,00', tag:'top'},
      {name:'Chá Gelado', desc:'Pêssego ou limão (500ml).', price:'12,00'},
    ]},
    { id:'drinks', name:'Drinks', desc:'Coquetelaria autoral da casa.', items:[
      {name:'Aperol Spritz', desc:'Aperol, espumante e água gaseificada.', price:'41,90', img:'/menu/IMG_APEROL.jpg'},
      {name:'Margarita', desc:'70ml de tequila prata, 20ml de limão espremido, 30ml de cointreau e borda de sal na taça.', price:'43,90'},
      {name:'Mojito', desc:'Rum branco, suco de limão, xarope simples, folhas de hortelã, angostura e água gaseificada.', price:'39,90', img:'/menu/IMG_MOJITO.jpg'},
      {name:'Clericot', desc:'Frutas frescas, espumante, licor de laranja e citrus.', price:'41,90', img:'/menu/IMG_CLERICOT.jpg'},
      {name:'La Sicília', desc:'Nib Gin Pera, uva thompson, limão siciliano e manjericão.', price:'41,90', img:'/menu/IMG_LASICILIA.jpg'},
      {name:'Nohar Red Mint', desc:'Suculentos cubos de melancia baby. Nib Gin Pera, melancia, hortelã e limão. Usamos uma técnica única de preparo a vácuo: o Red Mint é injetado na melancia, substituindo a água da fruta pelo coquetel.', price:'46,90', tag:'top', img:'/menu/IMG_REDMINT.jpg'},
      {name:'Fox Pitaya', desc:'Nib Gin Ink, xarope de açúcar, suco de limão-taiti, uvas niágara e folhas de manjericão.', price:'43,90', img:'/menu/IMG_FOXPITAYA.jpg'},
      {name:'Gin Mule Nohar', desc:'Nib Gin, xarope de açúcar, suco de limão-taiti, dashes de angostura e espuma de gengibre.', price:'39,90', img:'/menu/IMG_GINMULE.jpg'},
      {name:'Aged Negroni', desc:'Nib Gin, vermute rosso, Campari e laranja.', price:'46,90'},
      {name:'Caipirinha Absolut', desc:'Escolha o sabor: abacaxi, limão-taiti, morango ou maracujá.', price:'47,90'},
      {name:'Caipirinha Cachaça', desc:'Escolha o sabor: abacaxi, limão-taiti, morango ou maracujá.', price:'34,90'},
      {name:'Caipirinha Saquê', desc:'Escolha o sabor: abacaxi, limão-taiti, morango ou maracujá.', price:'34,90'},
      {name:'Pera Spritz', desc:'Refrescante coquetel de Nib Gin Pera, espumante, hortelã e água com gás.', price:'44,90', img:'/menu/IMG_PERASPRITZ.jpg'},
      {name:'Fitzgerald', desc:'Nib Gin, xarope de açúcar, suco de limão siciliano e dashes de Nib Bitter.', price:'41,90', img:'/menu/IMG_FITZGERALD.jpg'},
      {name:'Sunset', desc:'Nib Gin Ink, maracujá, laranja e cordeon.', price:'41,00', img:'/menu/IMG_SUNSET.jpg'},
      {name:'Espresso Cream', desc:'Licor 43, Amarula e café espresso.', price:'39,90'},
      {name:'Nohar Old Fashioned', desc:'Whisky bourbon, xarope simples e dashes de Nib Bitter.', price:'45,90', img:'/menu/IMG_OLDFASHIONED.jpg'},
      {name:'Fresh Martini', desc:'Nib Gin Pera, baunilha 1883, limão siciliano, dashes de chocolate bitter e elderflower 1883.', price:'39,90', img:'/menu/IMG_FRESHMARTINI.jpg'},
      {name:'Bourbon Ginger', desc:'Whisky bourbon, ginger beer 1883, baunilha 1883, dashes de Nib Bitter e limão siciliano.', price:'45,90', img:'/menu/IMG_BOURBONGINGER.jpg'},
      {name:'Dolce Amaro', desc:'Vodka, vermute tinto, xarope de açúcar, dashes de orange bitter, dashes de chocolate bitter e folhas de hortelã.', price:'39,90', img:'/menu/IMG_DOLCEAMARO.jpg'},
      {name:'Caipirinha Tropical de Cachaça', desc:'Abacaxi fresco, limão siciliano, cachaça Seleta e uma saborosa farofa de rapadura.', price:'41,90'},
      {name:'Caipirinha Tropical de Vodka', desc:'Abacaxi fresco, limão siciliano, vodka e uma saborosa farofa de rapadura.', price:'41,90'},
      {name:'Caipirinha Nohar de Cachaça', desc:'Uma versão tropical e refrescante da tradicional caipirinha: caju fresquinho, limão siciliano, nossa cachaça Seleta e uma saborosa farofa de rapadura.', price:'41,90'},
      {name:'Caipirinha Nohar de Vodka', desc:'Uma versão tropical e refrescante da tradicional caipirinha: caju fresquinho, limão siciliano, nossa melhor vodka e uma saborosa farofa de rapadura.', price:'41,90'},
    ]},
    { id:'vinhos', name:'Vinhos', desc:'Seleção nacional e importada. Consulte o garçom sobre safras e taça.', items:[
      {name:'Raposeira Branco RP', desc:'Branco · Portugal.', bottle:true, img:'/menu/IMG_W_RAPOSEIRA.jpg'},
      {name:'La Virtud Chardonnay', desc:'Branco · Chardonnay — Vale Central, Chile.', bottle:true, img:'/menu/IMG_W_LAVIRTUD.jpg'},
      {name:'Tarapacá León Chardonnay', desc:'Branco · Chardonnay — Vale Central, Chile.', bottle:true, img:'/menu/IMG_W_TARAPACA.jpg'},
      {name:'Morandé Terrarum Gewürztraminer', desc:'Branco · Gewürztraminer — Chile.', bottle:true, img:'/menu/IMG_W_MORANDE.jpg'},
      {name:'Sella & Mosca Anemone Rosato', desc:'Rosé · Alghero Rosato — Itália.', bottle:true, img:'/menu/IMG_W_ANEMONE.jpg'},
      {name:'José de Sousa Tinto', desc:'Tinto · Portugal.', bottle:true, img:'/menu/IMG_W_ARTISANAL.jpg'},
      {name:'Fray León Cabernet Sauvignon', desc:'Tinto · Cabernet Sauvignon — Chile.', bottle:true, img:'/menu/IMG_W_FRAYLEON.jpg'},
      {name:'PietraPura Cotis Primitivo di Manduria', desc:'Tinto · Primitivo di Manduria Riserva — Itália.', bottle:true, img:'/menu/IMG_W_PIETRAPURA.jpg'},
      {name:'TerraNoble Cabernet Sauvignon', desc:'Tinto · Cabernet Sauvignon — Chile.', bottle:true, img:'/menu/IMG_W_TERRANOBLE.jpg'},
      {name:'Muga Rioja Reserva', desc:'Tinto · Rioja Reserva — Espanha.', bottle:true, img:'/menu/IMG_W_MUGA.jpg'},
      {name:'Fray León Carménère', desc:'Tinto · Carménère — Chile.', bottle:true, img:'/menu/IMG_W_FRAYCARMENERE.jpg'},
      {name:'Luigi Bosca Pinot Noir', desc:'Tinto · Pinot Noir — Mendoza, Argentina.', bottle:true, img:'/menu/IMG_W_LUIGIBOSCA.jpg'},
      {name:'Tarapacá Gran Reserva Cabernet Sauvignon', desc:'Tinto · Cabernet Sauvignon Gran Reserva — Chile.', bottle:true, img:'/menu/IMG_W_TARAPACACAB.jpg'},
      {name:'Tarapacá Gran Reserva Syrah', desc:'Tinto · Syrah Gran Reserva — Chile.', bottle:true, img:'/menu/IMG_W_TARAPACASYRAH.jpg'},
      {name:'La Linda Malbec', desc:'Tinto · Malbec — Mendoza, Argentina (Luigi Bosca).', bottle:true, img:'/menu/IMG_W_LALINDA.jpg'},
      {name:'Morandé Creole Cinsault', desc:'Tinto · Cinsault — Itata, Chile.', bottle:true, img:'/menu/IMG_W_CREOLE.jpg'},
    ]},
    { id:'cervejas', name:'Cervejas', desc:'Chopps, long necks e artesanais.', items:[
      {name:'Chopp Heineken 300ml', desc:'Chopp lager tirado na hora.', bottle:true, img:'/menu/IMG_B_CHOPPHEINEKEN.jpg'},
      {name:'Chopp Heineken Caneca 500ml', desc:'Chopp lager na caneca gelada.', bottle:true, img:'/menu/IMG_B_CHOPPCANECA.jpg'},
      {name:'Heineken Long Neck 330ml', desc:'Lager premium.', bottle:true, img:'/menu/IMG_B_HEINEKENLN.jpg'},
      {name:'Stella Artois Pure Gold 330ml', desc:'Lager leve, sem glúten.', bottle:true, img:'/menu/IMG_B_STELLA.jpg'},
      {name:'Corona 330ml', desc:'Lager mexicana, refrescante.', bottle:true, img:'/menu/IMG_B_CORONA.jpg'},
      {name:'Lagunitas IPA 355ml', desc:'India Pale Ale americana, lupulada.', bottle:true, img:'/menu/IMG_B_LAGUNITAS.jpg'},
      {name:'Baden Baden IPA 600ml', desc:'IPA artesanal, aromática e amarga.', bottle:true, img:'/menu/IMG_B_BADENIPA.jpg'},
      {name:'Baden Baden Golden 600ml', desc:'Golden Ale artesanal, leve e maltada.', bottle:true, img:'/menu/IMG_B_BADENGOLD.jpg'},
      {name:'Baden Baden Peach 600ml', desc:'Cerveja de trigo com pêssego.', bottle:true, img:'/menu/IMG_B_BADENPEACH.jpg'},
    ]},
    { id:'espumantes', name:'Espumantes', desc:'Para brindar.', items:[
      {name:'Sella & Mosca Alghero Torbato Spumante', desc:'Brut · Torbato — Alghero, Itália.', bottle:true, img:'/menu/IMG_E_TORBATO.jpg'},
      {name:'Lambrusco Bianco Dolce dell’Emilia', desc:'Branco suave · Emília, Itália.', bottle:true, img:'/menu/IMG_E_LAMBRUSCO.jpg'},
    ]},
    { id:'happy-hour', name:'Happy Hour', desc:'De quinta a sábado, no fim de tarde.', items:[
      {name:'Combo Chopp + Porção', desc:'Chopp pilsen + porção de linguiça.', price:'49,00', tag:'top'},
      {name:'Dose Dupla de Drinks', desc:'2 drinks selecionados da carta.', price:'59,00', tag:'novo'},
      {name:'Porção da Parrilla', desc:'Mix de carnes para compartilhar.', price:'69,00'},
      {name:'Bruschetta + Taça de Vinho', desc:'Bruschetta de costela e taça de tinto.', price:'54,00'},
    ]},
  ]},
];
