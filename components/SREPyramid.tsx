import React from 'react';

// Cores atualizadas: Azul vibrante e Laranja de destaque (chamativo)
const BLUE_COLOR = '#007BFF'; // Azul vibrante
const HIGHLIGHT_COLOR = '#FFC107'; // Laranja de destaque (para Monitoramento, CI/CD e FinOps)
const DEFAULT_COLOR = '#6C757D'; // Cinza para as demais

const pyramidLayers = [
  { 
    name: 'Redução de Toil (FinOps)', 
    color: HIGHLIGHT_COLOR, 
    description: 'Automação de tarefas repetitivas e otimização de custos. Ex: Scripts para desligamento de recursos ociosos.' 
  },
  { 
    name: 'Desenvolvimento/Tooling', 
    color: BLUE_COLOR, 
    description: 'Melhoria contínua de ferramentas. Ex: Criação de ferramentas internas para simplificar operações.' 
  },
  { 
    name: 'Capacity Planning', 
    color: DEFAULT_COLOR, 
    description: 'Garantir recursos para o crescimento. Ex: Projeção de demanda e escalabilidade de infraestrutura.' 
  },
  { 
    name: 'Testes/Release (CI/CD)', 
    color: HIGHLIGHT_COLOR, 
    description: 'Lançamentos rápidos e seguros. Ex: Pipelines de CI/CD automatizadas com testes de regressão e performance.' 
  },
  { 
    name: 'Postmortems/RCA', 
    color: BLUE_COLOR, 
    description: 'Aprender com as falhas. Ex: Análise de causa raiz e implementação de ações preventivas.' 
  },
  { 
    name: 'Resposta a Incidentes', 
    color: DEFAULT_COLOR, 
    description: 'Mitigação rápida de problemas. Ex: Runbooks automatizados e sistemas de paging eficientes.' 
  },
  { 
    name: 'Monitoramento', 
    color: HIGHLIGHT_COLOR, 
    description: 'Visibilidade e alertas. Ex: Dashboards de Grafana com SLOs e alertas baseados em Prometheus.' 
  },
];

const SREPyramid: React.FC = () => {
  // A ordem de exibição é a ordem do array, mas o Monitoramento deve ser a base (primeiro a ser renderizado)
  const layers = pyramidLayers;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '400px', margin: '20px auto', border: '1px solid #333', borderRadius: '5px', overflow: 'hidden' }}>
      {layers.map((layer, index) => {
        // O Monitoramento (índice 6) deve ser 100% e o Redução de Toil (índice 0) deve ser o menor.
        // Invertendo a lógica de cálculo da largura para a pirâmide (base larga)
        const widthPercentage = 100 - ((layers.length - 1 - index) * 10); 
        const isBase = index === layers.length - 1; // Redução de Toil é o topo
        const isHighlight = layer.color === HIGHLIGHT_COLOR;

        return (
          <div
            key={layer.name}
            style={{
              width: `${widthPercentage}%`,
              backgroundColor: layer.color,
              color: isHighlight ? '#000' : '#FFF', // Texto preto para destaque (laranja) e branco para azul/cinza
              padding: '10px 5px',
              textAlign: 'center',
              border: '1px solid #333',
              boxSizing: 'border-box',
              marginBottom: '-1px', // Para sobrepor as bordas
              fontWeight: 'bold',
              fontSize: '0.8em',
              cursor: 'help', // Indica que há mais informações no title
              // Estilo para o topo da pirâmide (Redução de Toil)
              clipPath: index === 0 ? 'polygon(0% 0%, 100% 0%, 85% 100%, 15% 100%)' : 'none',
              // Estilo para a base da pirâmide (Monitoramento)
              borderBottomLeftRadius: isBase ? '5px' : '0',
              borderBottomRightRadius: isBase ? '5px' : '0',
              // Adicionando um efeito de sombra sutil para destaque
              boxShadow: isHighlight ? '0 0 10px rgba(255, 193, 7, 0.8)' : 'none',
            }}
            title={layer.description}
          >
            {layer.name}
          </div>
        );
      })}
    </div>
  );
};

export default SREPyramid;
