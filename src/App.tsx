import { ArrowRight, Clock3, PawPrint, Phone, X, Menu, Heart, Stethoscope, ShieldCheck, HeartHandshake, Syringe, Mail, MapPin } from "lucide-react";
import type { Animal, Page, Species } from './types';
import { useEffect, useState, type ReactNode } from "react";
 
const nav : {id: Page; label: string} [] = [
    {id: 'inicio', label: 'Início'},
    {id: 'servicos', label: 'Seviços'},
    {id: 'adocao', label: 'Adoção'},
    {id: 'cruza', label: 'Cruza responsável'},
    {id: 'contato', label: 'Contato'}
];
 
function App() {
 
    const [menuOpen, setMenuOpen] = useState(false);
    const [, setModal] = useState<'agendamento' | 'interesse' | null>(null);
    const [Page, setPage] = useState<Page>('inicio');
    const [filter, setFilter] = useState<'Todos' | Species>('Todos');
    const [animals, setAnimals] = useState<Animal[]>([]);

    useEffect(() => {
        const apiUrl = import.meta.env.VITE_API_URL || 'https://dog.ceo/api/breeds/image/random/6';

        async function carregarAnimais() {
            try {
                const resposta = await fetch(apiUrl);
                if (!resposta.ok) {
                    throw new Error(`Erro ao buscar animais: ${resposta.status}`);
                }

                const dados = await resposta.json() as { message?: string[]; status?: string };
                if (!Array.isArray(dados.message)) return;

                const nomes = ['Luna', 'Thor', 'Mel', 'Bob', 'Nina', 'Fred'];
                setAnimals(dados.message.map((imagem, indice) => ({
                    id: indice + 1,
                    nome: nomes[indice],
                    especie: 'Cachorro',
                    idade: 'Idade a confirmar',
                    porte: indice % 2 === 0 ? 'Medio' : 'Grande',
                    descricao: 'Animal disponível para adoção ou orientação responsável.',
                    emoji: '🐶',
                    cor: '#e7ecdf',
                    finalidade: indice < 4 ? 'adocao' : 'cruza',
                    imagem
                })));
            } catch (erro) {
                console.error(erro);
            }
        }

        carregarAnimais();
    }, []);
 
    function navigate(next: Page){
        setPage(next);
        setMenuOpen(false);
        setFilter('Todos');
        window.scroll({top: 0, behavior: 'smooth'});
    }
 
 
    const pageAnimals = animals.filter (
        (animal) =>
            animal.finalidade === (Page === 'cruza' ? 'cruza' : 'adocao') &&
        (filter === 'Todos' || animal.especie === filter)
    );
 
    return (
        <div className="site-shell">
            <div className="topbar">
                <span>
                    <Phone size={13}/> (81) 9 9929-7470
                </span>
                <span>
                    <Clock3 size={13}/> Seg a Sáb, 8h às 18h
                </span>
            </div>
            <header className="header">
                <button
                    className="brand"
                    onClick={() => navigate('inicio')}
                    aria-label="AuMigo, voltar ao início"
                >
                    <span>
                        <PawPrint size={23} fill="currentColor"/>
                    </span>
                    <span>
                        Au<span>Migo</span>
                        <small>CLINICA VETERINÁRIA</small>
                    </span>
                </button>
 
                <nav className={menuOpen ? 'nav open' : 'nav close'} aria-label="Menu principal">
                    {nav.map((item) =>(
                        <button
                            key = {item.id}
                            onClick={() => navigate(item.id)}
                        >
                            {item.label}
                        </button>
                    ))}
                </nav>
                <button onClick={() => setModal('agendamento')}>
                    Agendar consulta <ArrowRight size={16}/>
                </button>
 
                <button
                    className=""
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
                >
                    {menuOpen ? <X /> : <Menu/>}
 
                </button>
            </header>
 
            <main>
                {Page === 'inicio' && (
                    <>
                       <section className="hero">
                            <div className="hero-copy">
                                <span className="eyebrow">
                                    <span className="eyebrow-dot"/>CUIDADO QUE ACOLHE
                                </span>
                                <h1>Mais carinho para quem faz sua vida <em>mais feliz</em></h1>
                                <p>Saúde, bem-estar e novas histórias para seu melhor amigo. Aqui, cada patinha é parte da família</p>
                                <div className="hero-actions">
                                    <button
                                    className="btn btn-primary"
                                    onClick={() => setModal('agendamento')}
                                   
                                    >
                                        Agendar consulta
                                    </button>
                                    <button
                                         className="btn btn-light"
                                         onClick={() => navigate('adocao')}
                                    >
                                        Conhecer para adoção
                                    </button>
                                </div>
                                <div className="hero-trust">
                                    <div className="avatar-stack">
                                        <span>🐕</span>
                                        <span>🐈</span>
                                        <span>🐾</span>
                                    </div>
                                    <p>
                                        <strong>+2.000 pets</strong>
                                        <br/>
                                        cuidados com amor
                                    </p>
                                </div>
                            </div>
                            <div className="hero-image"
                            role="img"
                            aria-label="Cachorro e gato em uma clínica veterinária">
                                <div className="hero-badge">
                                    <Heart size={18} fill="currentColor"/>
                                    <span>
                                        Cuidado de verdade
                                        <br/>
                                        <strong>em cada detalhe</strong>
                                    </span>
                                </div>
                            </div>
                        </section>
                       
                        <div className="mini-features">
                            <div>
                                <span>
                                    <Stethoscope/>
                                </span>
                                <div>
                                    <strong>Equipe Especializada</strong>
                                    <small>Profissionais que amam pets</small>
                                </div>
                            </div>
 
                            <div>
                                <span>
                                    <ShieldCheck/>
                                </span>
                                <div>
                                    <strong>Cuidado Completo</strong>
                                    <small>Prevenção em cada fase da vida</small>
                                </div>
                            </div>
 
                            <div>
                                <span>
                                    <HeartHandshake/>
                                </span>
                                <div>
                                    <strong>Amor que transforma</strong>
                                    <small>Adoção com responsabilidade</small>
                                </div>
                            </div>
                        </div>
 
                        <br/>
                        <br/>
                        <hr/>
                        <section className="section">
                            <div className="section-heading">
                                <span className="eyebrow">O QUE FAZEMOS</span>
                                <h2>Um espaço para cuidar de <em>todos os momentos.</em></h2>
                                <p>Da primeira consulta ao encontro com um novo amigo, estamos por perto em cada etapa.</p>
                            </div>
                            <div className="service-grid">
                                <Service
                                    icon={<Stethoscope/>}
                                    title="Consultas veterinárias"
                                    description="Acompanhamento acolhedor e individual para cães e gatos."
                                    onClick={() => navigate('servicos')}
                                    tone="mint"                                
                                />
                                <Service
                                    icon={<Syringe/>}
                                    title="Vacinação e Prevenção"
                                    description="Proteção, orientação e cuidado para uma vida saudável"
                                    onClick={() => navigate('servicos')}
                                    tone="peach"                                
                                />
                                <Service
                                    icon={<Heart/>}
                                    title="Adoção responsável"
                                    description="Conectados animais especiais e famílias cheias de amor"
                                    onClick={() => navigate('adocao')}
                                    tone="lavender"                                
                                />
 
 
                                <article></article>
                            </div>
                        </section>
                        <section className="adoption-teaser">
                            <div className="teaser-photo">
                                <img
                                    src="/img/adoption-pets.jpg"
                                    alt="Cachorro e gato juntos em um sofá"
                                    loading="lazy"
                                />
                            </div>
                            <div>
                                <span className="eyebrow">UMA NOVA HISTÓRIA COMEÇA AQUI</span>
                                <h2>Um lar muda tudo</h2>
                                <br/>
                                <em>Inclusive a sua vida.</em>
                                <p>Conheça os animais que esperam por uma família. A adoção é acompanhada com carinho e orientação da nossa equipe.</p>
                                <button className="btn btn-primary" onClick={() => navigate('adocao')}>
                                    Ver animais para adoção <ArrowRight size={18}/>
                                </button>
                            </div>
                        </section>
                        <section className="section values">
                            <div className="section-heading">
                                <span>NOSSO JEITO DE CUIDAR</span>
                                <h2>Bem-estar em primeiro lugar.</h2>
                            </div>
                            <div className="values-grid">
                                <div>
                                    <span>01</span>
                                    <h3>Escuta e acolhimento</h3>
                                    <p>Entendemos cada pet e cada família</p>
                                </div>
 
                                <div>
                                    <span>02</span>
                                    <h3>Orientação clara</h3>
                                    <p>Explicamos cada etapa para que você participe das decisões com segurança.</p>
                                </div>
 
                                <div>
                                    <span>03</span>
                                    <h3>Responsabilidade</h3>
                                    <p>Saúde e bem-estar orientam consultas, adoções e encontros para cruza.</p>
                                </div>
                            </div>
                        </section>
                    </>
                )}
 
                {Page === 'servicos' && (
                    <>
                    <PageHero
                        eyebrow = 'NOSSOS SERVIÇOS'
                        title = 'Cuidado completo com cada fase da vida.'
                        text = 'Atendimento com atenção, ciência e carinho para seu companheirinho(a).'
                        emoji="🩺"
                    />
                    <section>
                        <div className="detail-grid">
                            <Detail
                              number="01"
                              icon={<Stethoscope/>}
                              title="Consultas clínicas"
                              text="Avaliação geral, orientação preventiva e acompanhamento personalizado para cães e gatos."
                           
                            />
                             <Detail
                              number="02"
                              icon={<Syringe/>}
                              title="Vacinação"
                              text="Planejamento vacinal de acordo com idade, histórico e recomendação veterinária."
                           
                            />
                            <Detail
                              number="03"
                              icon={<ShieldCheck/>}
                              title="Prevenção"
                              text="Orientações sobre alimentação, higiene, controle de parasitas e qualidade de vida."
                           
                            />
                            <Detail
                              number="04"
                              icon={<Heart/>}
                              title="Acompanhamento"
                              text="Cuidado contínuo para filhotes, adultos e idosos, com atenção às necessidades de cada fase."
                           
                            />
                        </div>
                        <div>
                            <div>
                                <span>PRECISA DE AJUDA</span>
                                <h2>Vamos cuidar do seu pet juntos</h2>
                                <p>Conte o que você precisa e nossa equipe entrará em contato.</p>
                            </div>
                            <button
                                className="btn btn-primary"
                                onClick={() => setModal ('agendamento')}
                                >Agendar consulta <ArrowRight size={18}/></button>
                        </div>
                    </section>
                    </>
                )}
               
            <section>
                    <div>
                        <Detail
                            number="01"
                            icon={<Stethoscope/>}
                            title="Consultas clínicas"
                            text="Avaliação geral, orientação preventiva e acompanhamento personalizado para cães e gatos."
                        />
                        <Detail
                            number="02"
                            icon={<Syringe/>}
                            title="Vacinação"
                            text="Planejamento vacinal de acordo com idade, histórico e recomendação veterinária."
                        />
                        <Detail
                            number="03"
                            icon={<ShieldCheck/>}
                            title="Prevenção"
                            text="Orientações sobre alimentação, higiene, controle de parasitas e qualidade de vida."
                        />
                        <Detail
                            number="04"
                            icon={<Heart/>}
                            title="Acompanhamento"
                            text="Cuidado contínuo para filhotes, adultos e idosos, com atenção às necessidades de cada fase."
                        />
                    </div>
                    <div>
                        <div>
                            <span>PRECISA DE AJUDA</span>
                            <h2>Vamos cuidar do seu pet juntos</h2>
                            <p>Conte o que você precisa e nossa equipe entrará em contato.</p>
                        </div>
                        <button
                            className="btn btn-primary"
                            onClick={() => setModal('agendamento')}
                        >Agendar consulta <ArrowRight size={18}/></button>
                    </div>
            </section>
 
                {(Page === 'adocao' || Page === 'cruza') && (
                    <>
                        <PageHero
                            eyebrow={Page === 'adocao' ?  'ADOTE UM AMIGO' : 'ENCONTROS RESPONSÁVEIS'}
                            title={Page === 'adocao' ?  'Seu novo melhor amigo pode estar aqui.' : 'Cruza com cuidado começa pela saúde.'}
                            text={Page === 'adocao' ? 'Conheça nossos companheiros e dê início a uma história cheia de amor.'
                                    : 'Aproximamos tutores com orientação veterinária e compromisso com bem-estar animal.' }
                            emoji={Page === 'adocao' ? '🐾' : '❤️'}
                        />
                        <section className="section listing">
                            <div className="listing-head">
                                <div>
                                    <span className="eyebrow">
                                        {Page === 'adocao' ? 'À ESPERA DE UM LAR' : 'PERFIS DISPONÍVEIS'}
                                    </span>
                                    <h2>
                                        {Page === 'adocao' ? 'Conheça quem espera por você.' : 'Conheça os animais!'}
                                    </h2>
                                </div>
 
                                <div className="filters" aria-label="Filtrar animais">
                                    {(['Todos', 'Cachorro', 'Gato'] as const).map((item) => (
                                        <button
                                            key={item}
                                            className={filter === item ? 'selected' : ''}
                                            onClick={() => setFilter(item)}
                                       
                                        >
                                            {item === 'Todos' ? 'Todos' : item === 'Cachorro' ? 'Cães' : 'Gatos'}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="animal-grid">
                                {pageAnimals.map((animal) => (
                                    <article className="animal-card" key={animal.id}>
                                        <div
                                            className={`animal-art photo-${animal.id}`}
                                            role="img"
                                            aria-label={`Foto de ${animal.nome}`}
                                            style={animal.imagem ? { backgroundImage: `url("${animal.imagem}")` } : undefined}
                                        >
                                            <small>{animal.especie}</small>
                                        </div>
                                        <div className="animal-info">
                                            <div className="animal-name">
                                                <h3>{animal.nome}</h3>
                                                <Heart size={18}/>
                                            </div>
                                            <p className="animal-meta">
                                                {animal.idade} <span>●</span> Porte {animal.porte.toLowerCase()}</p>
                                            <button
                                                onClick={() => {}}
                                            >
                                                {Page === 'adocao' ? 'Quero conhecer' : 'Tenho interesse'}
                                                <ArrowRight size={17}/>
                                            </button>
                                        </div>
                                    </article>
                                ))}
                            </div>
                            <div className="info-note">
                                <ShieldCheck size={21}/>
                                <p>
                                    {
                                        Page === 'adocao' ? 'Toda adoção passa por uma conversa com a equipe para ajudar a encontrar o lar ideal.' : 'A cruza exige avaliação veterinária, exames adequados e decisão responsável dos tutores. O cadastro não garante a realização do encontro.'
                                    }
                                </p>
                            </div>
                        </section>
                    </>
                )}
 
                {Page === 'contato' &&(
                    <>
                        <PageHero
                            eyebrow="FALE COM A GENTE"
                            title="Estamos pertinhos quando você precisar"
                            text="Tire suas dúvidas, agende uma visita ou venha conhecer nosso espaço."
                            emoji="🗨️"
                        />
 
                        <section>
                            <div>
                                <span>NOSSO CONTATO</span>
                                <h2>Vamos conversar</h2>
                                <p> Será um prazer ajudar você e seu pet.</p>
                                <div>
                                    <Phone/>
                                    <div>
                                        <strong>Telefone</strong>
                                        <span>(81) 9 9929-7470</span>
                                    </div>
                                </div>
                                <div>
                                    <Mail />
                                    <div>
                                        <strong>E-mail</strong>
                                        <span>contato@aumigo.com.br</span>
                                    </div>
                                </div>
                                <div>
                                    <MapPin />
                                    <div>
                                        <strong>Endereço da nossa clínica</strong>
                                        <span>Rua Adjair da Silva Caser, 123 - Caruaru/PE</span>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div>
                                    <div>🐶</div>
                                    <h3>Seu pet merece um cuidado especial.</h3>
                                    <p>Agende uma conversa com nossa equipe.</p>
                                    <button>Agendar consulta <ArrowRight size={18}/></button>
                                </div>
                            </div>
                        </section>
                    </>
                )}
 
                <footer>
                    <div>
                        <div>
                            <button>
                                <span> <PawPrint size={22}/></span>
                                <span>Au<span>Migo</span></span>
                                <small>CLÍNICA VETERINÁRIA</small>
                            </button>
                            <p>Cuidado, carinho e novas histórias para todos nossos melhores amigos.</p>
                        </div>
                        <div>
                            <h4>Explore</h4>
                            {nav.map((item) => (
                                <button key={item.id} onClick={() => navigate(item.id)}>{item.label}</button>
                            ))}
                        </div>
                        <div>
                            <h4>Contatos</h4>
                            <p>Rua Adjair da Silva Caser, 123
                                <br />
                                Caruaru/PE
                            </p>
                            <p>
                                (81) 9 9929-7470
                                <br />
                                contato@aumigo.com.br
                            </p>
                        </div>
                        <div>
                            <h4>Horários</h4>
                            <p>Segunda a Sábado,
                                <br />
                                8h às 18h
                            </p>
                        </div>
                    </div>
                    <div>
                        <span>@AuMigo. Projeto 2ªA - Senac Caruaru</span>
                        <span>Feito com carinho para cada patinha.</span>
                    </div>
                </footer>
            </main>
        </div>
    );
 
function Service({
        icon,
        title,
        description,
        onClick,
        tone
    } : {
        icon: ReactNode;
        title: string;
        description: string;
        onClick: () => void;
        tone: string;
    }) {
        return(
            <article className="service-card">
                <span className={`service-icon ${tone}`}>{icon}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <button onClick={onClick}>Saiba mais <ArrowRight size={16}/></button>
            </article>
        );
    }
}
 
 
 
function PageHero({
    eyebrow,
    title,
    text,
    emoji,
}:{
    eyebrow: string;
    title: string;
    text: string;
    emoji: string;
}){
    return(
        <section className="page-hero">
            <div>
                <span className="eyebrow">{eyebrow}</span>
                <h1>{title}</h1>
                <p>{text}</p>
            </div>
            <span className="page-hero-emoji">{emoji}</span>
            <span className="page-hero-shape shape-one"></span>
            <span className="page-hero-shape shape-two"></span>
        </section>
    )
}
 
function Detail({
    number,
    icon,
    title,
    text
}:{
    number: string;
    icon: React.ReactNode;
    title: string;
    text: string;
}){
    return(
        <article className="detail-card">
            <div>
                <span className="detail-icon">{icon}</span>
                <small>{number}</small>
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
        </article>
    )
}
 
export default App;