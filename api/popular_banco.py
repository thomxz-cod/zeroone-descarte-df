from database import SessionLocal
from models import Regioes, Pontos_descarte

def popular_banco():
    db = SessionLocal()

    try:
        if db.query(Regioes).count() > 0:
            print('Banco já populado. Pulando...')
            return

        taguatinga = Regioes(nome="Taguatinga")
        vicente_pires = Regioes(nome="Vicente Pires")
        sobradinho = Regioes(nome="Sobradinho")
        aguas_claras = Regioes(nome="Aguas Claras")
        ceilandia = Regioes(nome="Ceilandia")

        db.add_all([taguatinga, vicente_pires, sobradinho, aguas_claras, ceilandia])
        db.flush()

        pontos = [
            # --- Taguatinga ---
            Pontos_descarte(
                nome="Alameda Shopping",
                endereco="CSB 02, Lotes 01/04 - Taguatinga Sul, Brasília - DF",
                regiao_id=taguatinga.id,
                tipos_aceitos="Computadores, notebooks, monitores, televisores, celulares, cabos, carregadores, eletroportáteis e baterias",
                horario="Segunda a sábado, das 10h às 22h; domingos e feriados, das 12h às 20h",
                contato="(61) 3352-1234",
            ),
            Pontos_descarte(
                nome="Sesc Taguatinga Norte",
                endereco="CNB 12, Área Especial 2/3 - Taguatinga Norte, Brasília - DF",
                regiao_id=taguatinga.id,
                tipos_aceitos="Informática, televisores, celulares, eletroportáteis, cabos, carregadores e baterias de notebook/no-break",
                horario="Segunda a sexta, das 8h às 21h; sábado, das 8h às 17h",
                contato="(61) 3451-9100",
            ),
            Pontos_descarte(
                nome="JK Shopping",
                endereco="QNM 34, Área Especial 01 - Taguatinga Norte, Brasília - DF",
                regiao_id=taguatinga.id,
                tipos_aceitos="Equipamentos de informática, celulares, televisores, eletroeletrônicos, fios, cabos e carregadores",
                horario="Segunda a sábado, das 10h às 22h; domingos e feriados, das 12h às 20h",
                contato="(61) 3246-8601",
            ),
            Pontos_descarte(
                nome="Administração Regional de Taguatinga (Praça do Relógio)",
                endereco="Praça do Relógio, Setor Central - Taguatinga, Brasília - DF",
                regiao_id=taguatinga.id,
                tipos_aceitos="Eletroeletrônicos de pequeno e médio porte (até 30x55cm), celulares, tablets, notebooks, pilhas e baterias",
                horario="Segunda a sexta, das 8h às 18h",
                contato="(61) 3353-9100",
            ),

            # --- Vicente Pires (4 pontos fixos) ---
            Pontos_descarte(
                nome="Administração Regional de Vicente Pires (PEV Reciclotech)",
                endereco="Rua 04 A, Travessa 04, Área Especial s/nº - Setor Habitacional Vicente Pires, Brasília - DF",
                regiao_id=vicente_pires.id,
                tipos_aceitos="Computadores, monitores, notebooks, celulares, televisores, eletroportáteis, cabos, carregadores e baterias",
                horario="Segunda a sexta, das 8h às 12h e das 14h às 18h",
                contato="(61) 3550-6293",
            ),
            Pontos_descarte(
                nome="Drogasil - Vicente Pires (Rua 4A)",
                endereco="Rua 04 A, Chácara 109, Lote 1A - Setor Habitacional Vicente Pires, Brasília - DF",
                regiao_id=vicente_pires.id,
                tipos_aceitos="Pilhas comuns, pilhas recarregáveis, baterias portáteis e pequenos acessórios eletrônicos",
                horario="Todos os dias, das 7h às 23h",
                contato="(61) 3382-5925",
            ),
            Pontos_descarte(
                nome="Drogasil - Vicente Pires (Rua 12 / Chácara 312A)",
                endereco="Rua 12, Chácara 312A, Loja 2 - Setor Habitacional Vicente Pires, Brasília - DF",
                regiao_id=vicente_pires.id,
                tipos_aceitos="Pilhas, baterias portáteis e pequenos aparelhos eletrônicos descartáveis",
                horario="Segunda a sábado, das 7h às 23h; domingos e feriados, das 8h às 22h",
                contato="(61) 99645-1756",
            ),
            Pontos_descarte(
                nome="Drogasil - Vicente Pires (Rua 12 / Chácara 324A)",
                endereco="Rua 12, Chácara 324A, Lote 1 - Setor Habitacional Vicente Pires, Brasília - DF",
                regiao_id=vicente_pires.id,
                tipos_aceitos="Pilhas, baterias pequenas, cabos e acessórios eletrônicos portáteis",
                horario="Todos os dias, das 7h às 23h",
                contato="(61) 99659-2800",
            ),

            # --- Sobradinho (3 pontos fixos) ---
            Pontos_descarte(
                nome="Administração Regional de Sobradinho / Biblioteca Van Gogh (PEV Reciclotech)",
                endereco="Quadra 08, Área Especial - Sobradinho, Brasília - DF",
                regiao_id=sobradinho.id,
                tipos_aceitos="Computadores, notebooks, monitores, impressoras, celulares, televisores, cabos, carregadores, pilhas e baterias",
                horario="Segunda a sexta, das 8h às 17h",
                contato="(61) 3453-9126",
            ),
            Pontos_descarte(
                nome="Parque Ecológico Jequitibás (PEV Reciclotech / Brasília Ambiental)",
                endereco="Quadra 10/11, Área Especial 04, Avenida do Contorno - Sobradinho, Brasília - DF",
                regiao_id=sobradinho.id,
                tipos_aceitos="Eletroeletrônicos de pequeno e médio porte, periféricos de informática, celulares, pilhas e baterias",
                horario="Todos os dias, das 6h às 18h",
                contato="(61) 3559-1111",
            ),
            Pontos_descarte(
                nome="Drogasil - Sobradinho (Quadra Central)",
                endereco="Quadra Central, Bloco 03, Lote 01 - Sobradinho, Brasília - DF",
                regiao_id=sobradinho.id,
                tipos_aceitos="Pilhas comuns, pilhas recarregáveis, baterias portáteis e pequenos eletrônicos",
                horario="Todos os dias, das 7h às 23h",
                contato="(61) 3387-1220",
            ),

            # --- Águas Claras (2 pontos fixos) ---
            Pontos_descarte(
                nome="Estação de Metrô Águas Claras (PEV Reciclotech)",
                endereco="Avenida das Araucárias, 1835/2005 - Águas Claras, Brasília - DF",
                regiao_id=aguas_claras.id,
                tipos_aceitos="Celulares, notebooks, carregadores, fones de ouvido, periféricos, pilhas, baterias e pequenos eletroeletrônicos",
                horario="Segunda a sábado, das 5h30 às 23h30; domingos e feriados, das 7h às 19h",
                contato="(61) 3353-7338",
            ),
            Pontos_descarte(
                nome="Maggiore Shopping (PEV Reciclotech)",
                endereco="Avenida das Araucárias, 305 - Águas Claras, Brasília - DF",
                regiao_id=aguas_claras.id,
                tipos_aceitos="Eletroeletrônicos de pequeno porte, informática, celulares, cabos, pilhas e baterias",
                horario="Segunda a sábado, das 9h às 22h; domingos, das 13h às 19h",
                contato="(61) 3435-4455",
            ),

            # --- Ceilândia (3 pontos fixos) ---
            Pontos_descarte(
                nome="Sesc Ceilândia",
                endereco="QNN 27, Área Especial, Lote B - Ceilândia Norte, Brasília - DF",
                regiao_id=ceilandia.id,
                tipos_aceitos="Equipamentos de informática, celulares, televisores, pequenos eletroeletrônicos, cabos, pilhas e baterias",
                horario="Segunda a sexta, das 6h às 22h; sábados e domingos, das 8h às 17h",
                contato="(61) 3218-9101",
            ),
            Pontos_descarte(
                nome="Administração Regional de Ceilândia (PEV Reciclotech)",
                endereco="QNM 13, Módulo B - Ceilândia Centro, Brasília - DF",
                regiao_id=ceilandia.id,
                tipos_aceitos="Resíduos eletroeletrônicos de pequeno e médio porte, informática, celulares, pilhas e baterias",
                horario="Segunda a sexta, das 8h às 18h",
                contato="(61) 3550-6231",
            ),
            Pontos_descarte(
                nome="Estação de Metrô Ceilândia Centro (PEV Reciclotech)",
                endereco="QNM 11/13, Área Especial - Ceilândia Centro, Brasília - DF",
                regiao_id=ceilandia.id,
                tipos_aceitos="Celulares, notebooks, placas eletrônicas, periféricos, cabos, carregadores, pilhas e baterias",
                horario="Segunda a sábado, das 5h30 às 23h30; domingos e feriados, das 7h às 19h",
                contato="(61) 3353-7338",
            ),
        ]

        for i in pontos:
            db.add(i)
    
        db.commit()
        print('Banco populado com sucesso!')
    except Exception as e:
        db.rollback()
        print(f'Erro: {e}')
    finally:
        db.close()