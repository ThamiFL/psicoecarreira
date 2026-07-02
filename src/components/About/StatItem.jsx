// =====================================================================
// StatItem.jsx
// -----------------------------------------------------------------------
// Subcomponente que renderiza um único número em destaque da seção
// Sobre, com animação de contagem (useCountUp). Foi extraído em um
// arquivo próprio porque hooks não podem ser chamados dentro de loops
// no componente pai — cada <StatItem> tem sua própria instância do
// hook, uma por número.
// =====================================================================

import PropTypes from 'prop-types';
import { useCountUp } from '../../hooks/useCountUp';

function StatItem({ stat }) {
  const { count, ref } = useCountUp(stat.value);

  return (
    <div ref={ref} className="about__stat">
      <dt className="about__stat-value">
        {count}
        {stat.suffix}
      </dt>
      <dd className="about__stat-label">{stat.label}</dd>
    </div>
  );
}

StatItem.propTypes = {
  stat: PropTypes.shape({
    id: PropTypes.string.isRequired,
    value: PropTypes.number.isRequired,
    suffix: PropTypes.string,
    label: PropTypes.string.isRequired,
  }).isRequired,
};

export default StatItem;
