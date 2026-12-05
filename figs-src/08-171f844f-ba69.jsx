export default () => {
  const ink = 'var(--cds-text-primary)', quiet = 'var(--cds-text-secondary)', edge = 'var(--cds-chart-axis)', grid = 'var(--cds-chart-grid)', tint = 'var(--cds-chart-reference-tint)', money = 'var(--cds-chart-categorical-2)';
  const cx = i => 174 + i * 124;
  const W = 108, H = 34, hy = 73;
  const head = i => <g><rect x={cx(i) - W / 2 + 2} y={hy + 2} width={W} height={H} rx='10' fill={ink} fillOpacity='0.05'/><rect x={cx(i) - W / 2} y={hy} width={W} height={H} rx='10' fill='url(#mf-g-n)' stroke={edge} strokeWidth='1.25'/></g>;
  const band = (y0, h) => <rect x='16' y={y0} width='728' height={h} rx='14' fill={tint} fillOpacity='0.45'/>;
  const lifeEnd = 455;
  const life = (x, gaps) => { let d = `M${x} ${hy + H}`; gaps.forEach(g => { d += `V${g.at(0)}M${x} ${g.at(1)}`; }); d += `V${lifeEnd}`; return <path d={d} fill='none' stroke={grid} strokeWidth='1.25' strokeDasharray='3 4'/>; };
  const pay = (a, b, y, dash) => <path d={`M${cx(a)} ${y}H${b > a ? cx(b) - 3 : cx(b) + 3}`} fill='none' stroke={money} strokeWidth='2' strokeDasharray={dash ? '7 5' : 'none'} markerEnd='url(#mf-arrow)'/>;
  const mid = (a, b) => (cx(a) + cx(b)) / 2;
  // split bar (Bob's 100.00 in four parts), widths are illustrative, not to scale
  const by = 463, barY = by + 30, barH = 34;
  const segs = [
    { x: 150, w: 290, amt: '97.50 · 商户（咖啡店）', who: '到手 = 100 − 扣率 2.50', hot: false, id: 'mer' },
    { x: 440, w: 96, amt: '1.80', who: '发卡行 · 交换费', hot: true, id: 'iss' },
    { x: 536, w: 96, amt: '0.13', who: '卡组织 · 网络费', hot: true, id: 'sch' },
    { x: 632, w: 96, amt: '0.57', who: '收单行 · 收单利润', hot: true, id: 'acq' },
  ];
  // net positions
  const ny = 543, py = ny + 9;
  const pill = i => <g><rect x={cx(i) - 40 + 2} y={py + 2} width='80' height='20' rx='10' fill={ink} fillOpacity='0.05'/><rect x={cx(i) - 40} y={py} width='80' height='20' rx='10' fill='url(#mf-g-n)' stroke={edge} strokeWidth='1.25'/></g>;
  const nets = [
    { v: '−100.00', d1: '付 100，只付一次', d2: '借记卡或信用卡二选一', id: 'ch' },
    { v: '+97.50', d1: '= 100 − 扣率 2.50', d2: '', id: 'mer' },
    { v: '+0.57', d1: '= 收 98.20 − 付 97.50', d2: '− 网络费 0.13', id: 'acq' },
    { v: '+0.13', d1: '= 收单侧网络费', d2: '98.20 收付相抵，不留', id: 'sch' },
    { v: '+1.80', d1: '= 收 100 − 付 98.20', d2: '即交换费', id: 'iss' },
  ];
  return <svg viewBox='0 0 760 664' role='img' aria-label='资金流：钱比信息晚一天、方向相反，Bob 的 100 美元最后分成四份' fontSize='10'>
    <defs>
      <marker id='mf-arrow' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='5' markerHeight='5' orient='auto-start-reverse'><path d='M0 0L10 5L0 10z' fill={money}/></marker>
      <linearGradient id='mf-g-n' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stopColor={edge} stopOpacity='0.12'/><stop offset='1' stopColor={edge} stopOpacity='0.03'/></linearGradient>
      <linearGradient id='mf-g-hot' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stopColor={money} stopOpacity='0.24'/><stop offset='1' stopColor={money} stopOpacity='0.07'/></linearGradient>
    </defs>
    <text data-claude-text-id='title' x='24' y='28' fontSize='15' fontWeight='700' fill={ink}>资金流：钱比信息晚一天、方向相反，Bob 的 100 美元最后分成四份</text>
    <text data-claude-text-id='subtitle' x='24' y='47' fontSize='10.5' fill={quiet}>Bob 刷招行的 VISA 卡在咖啡店付 100 美元，单位美元，费率为示意值；箭头按单笔画，实际并入当天净额；发卡行的网络费另行出账，本图不计</text>
    <text data-claude-text-id='subtitle-2' x='24' y='62' fontSize='10.5' fill={quiet}>橙色实线 = 结算款，橙色虚线 = 周期性费用账单；两条 100.00 是借记卡、信用卡二选一，Bob 只付一次；分段条橙色段 = 扣率 2.50 拆成的三份</text>
    <g data-claude-anchor='bands'>{band(119, 38)}{band(163, 126)}{band(295, 48)}{band(349, 48)}{band(403, 52)}</g>
    <g data-claude-anchor='lifelines'>{life(cx(0), [])}{life(cx(1), [])}{life(cx(2), [[131, 146], [245, 260], [268, 283], [412, 427], [435, 450]])}{life(cx(3), [])}{life(cx(4), [])}</g>
    <g data-claude-anchor='head-cardholder'>{head(0)}<text data-claude-text-id='h-ch' x={cx(0)} y={hy + 14} textAnchor='middle' fontSize='11' fontWeight='700' fill={ink}>持卡人</text><text data-claude-text-id='h-ch-sub' x={cx(0)} y={hy + 28} textAnchor='middle' fill={quiet}>Bob</text></g>
    <g data-claude-anchor='head-merchant'>{head(1)}<text data-claude-text-id='h-mer' x={cx(1)} y={hy + 14} textAnchor='middle' fontSize='11' fontWeight='700' fill={ink}>商户</text><text data-claude-text-id='h-mer-sub' x={cx(1)} y={hy + 28} textAnchor='middle' fill={quiet}>咖啡店</text></g>
    <g data-claude-anchor='head-acquirer'>{head(2)}<text data-claude-text-id='h-acq' x={cx(2)} y={hy + 14} textAnchor='middle' fontSize='11' fontWeight='700' fill={ink}>收单行</text><text data-claude-text-id='h-acq-sub' x={cx(2)} y={hy + 28} textAnchor='middle' fill={quiet}>建行</text></g>
    <g data-claude-anchor='head-scheme'>{head(3)}<text data-claude-text-id='h-sch' x={cx(3)} y={hy + 14} textAnchor='middle' fontSize='11' fontWeight='700' fill={ink}>卡组织</text><text data-claude-text-id='h-sch-sub' x={cx(3)} y={hy + 28} textAnchor='middle' fill={quiet}>VISA</text></g>
    <g data-claude-anchor='head-issuer'>{head(4)}<text data-claude-text-id='h-iss' x={cx(4)} y={hy + 14} textAnchor='middle' fontSize='11' fontWeight='700' fill={ink}>发卡行</text><text data-claude-text-id='h-iss-sub' x={cx(4)} y={hy + 28} textAnchor='middle' fill={quiet}>招行</text></g>
    <g data-claude-anchor='stage-labels'>
      <text data-claude-text-id='s-auth' x='32' y='135' fontSize='11.5' fontWeight='700' fill={ink}>①② 授权与清算</text><text data-claude-text-id='s-auth-t' x='32' y='149' fill={quiet}>周一</text>
      <text data-claude-text-id='s-settle' x='32' y='182' fontSize='11.5' fontWeight='700' fill={ink}>③ 结算</text><text data-claude-text-id='s-settle-t' x='32' y='196' fill={quiet}>周二（T+1）</text>
      <text data-claude-text-id='s-post' x='32' y='314' fontSize='11.5' fontWeight='700' fill={ink}>④ 入账</text><text data-claude-text-id='s-post-t' x='32' y='328' fill={quiet}>周二到周四</text>
      <text data-claude-text-id='s-fee' x='32' y='368' fontSize='11.5' fontWeight='700' fill={ink}>网络费</text><text data-claude-text-id='s-fee-t' x='32' y='382' fill={quiet}>按周期出账</text>
      <text data-claude-text-id='s-repay' x='32' y='422' fontSize='11.5' fontWeight='700' fill={ink}>⑤ 还款</text><text data-claude-text-id='s-repay-t' x='32' y='436' fill={quiet}>下月，仅信用卡</text>
    </g>
    <text data-claude-text-id='no-move' x={mid(0, 4)} y='142' textAnchor='middle' fill={quiet}>只冻结额度、交换数据，没有任何转账</text>
    <g data-claude-anchor='pay-issuer'>{pay(4, 3, 187, false)}<text data-claude-text-id='a-iss' x={mid(3, 4)} y='180' textAnchor='middle' fontSize='11' fontWeight='700' fill={ink}>98.20</text><text data-claude-text-id='n-iss' x={mid(3, 4)} y='201' textAnchor='middle' fill={quiet}>少付 1.80，即交换费</text></g>
    <g data-claude-anchor='pay-acquirer'>{pay(3, 2, 219, false)}<text data-claude-text-id='a-acq' x={mid(2, 3)} y='212' textAnchor='middle' fontSize='11' fontWeight='700' fill={ink}>98.20</text><text data-claude-text-id='n-acq' x={mid(2, 3)} y='233' textAnchor='middle' fill={quiet}>经 VISA 结算账户</text></g>
    <g data-claude-anchor='pay-debit'>{pay(0, 4, 263, false)}<text data-claude-text-id='a-debit' x={mid(0, 4)} y='256' textAnchor='middle' fontSize='11' fontWeight='700' fill={ink}>100.00 · 借记卡：周二入账时从存款扣</text><text data-claude-text-id='n-debit' x={mid(0, 4)} y='278' textAnchor='middle' fill={quiet}>和 ⑤ 的信用卡还款二选一，Bob 只付一次</text></g>
    <g data-claude-anchor='pay-merchant'>{pay(2, 1, 319, false)}<text data-claude-text-id='a-mer' x={mid(1, 2)} y='312' textAnchor='middle' fontSize='11' fontWeight='700' fill={ink}>97.50</text><text data-claude-text-id='n-mer' x={mid(1, 2)} y='333' textAnchor='middle' fill={quiet}>扣掉扣率 2.50</text></g>
    <g data-claude-anchor='fee-acquirer'>{pay(2, 3, 373, true)}<text data-claude-text-id='a-fee-acq' x={mid(2, 3)} y='366' textAnchor='middle' fontSize='11' fontWeight='700' fill={ink}>0.13</text><text data-claude-text-id='n-fee-acq' x={mid(2, 3)} y='387' textAnchor='middle' fill={quiet}>收单侧网络费</text></g>
    <g data-claude-anchor='pay-credit'>{pay(0, 4, 430, false)}<text data-claude-text-id='a-credit' x={mid(0, 4)} y='423' textAnchor='middle' fontSize='11' fontWeight='700' fill={ink}>100.00 · 信用卡：到期还款</text><text data-claude-text-id='n-credit' x={mid(0, 4)} y='445' textAnchor='middle' fill={quiet}>此前由发卡行垫付；和 ③ 的借记卡扣款二选一</text></g>
    <g data-claude-anchor='split-bar'>
      {band(by, 72)}
      <text data-claude-text-id='split-label' x='32' y={barY + 13} fontSize='11.5' fontWeight='700' fill={ink}>100 美元怎么分</text>
      <text data-claude-text-id='split-label-t' x='32' y={barY + 27} fill={quiet}>四份合计 100.00</text>
      <text data-claude-text-id='split-note' x='150' y={by + 19} fill={quiet}>Bob 付的 100.00（宽度为示意，非比例）</text>
      <path d={`M442 ${by + 25}V${by + 20}H726V${by + 25}`} fill='none' stroke={money} strokeWidth='1.25'/>
      <text data-claude-text-id='split-mdr' x='584' y={by + 15} textAnchor='middle' fontSize='11' fontWeight='700' fill={ink}>扣率 2.50 = 1.80 + 0.13 + 0.57</text>
      {segs.map(s => <g><rect x={s.x} y={barY} width={s.w} height={barH} fill={s.hot ? 'url(#mf-g-hot)' : 'url(#mf-g-n)'} stroke={s.hot ? money : edge} strokeWidth={s.hot ? 1.5 : 1.25}/><text data-claude-text-id={`seg-${s.id}`} x={s.x + s.w / 2} y={barY + 14} textAnchor='middle' fontSize='11' fontWeight='700' fill={ink}>{s.amt}</text><text data-claude-text-id={`seg-${s.id}-who`} x={s.x + s.w / 2} y={barY + 27} textAnchor='middle' fontSize='9.5' fill={quiet}>{s.who}</text></g>)}
    </g>
    <g data-claude-anchor='net-positions'>
      {band(ny, 70)}
      <text data-claude-text-id='net-label' x='32' y={py + 14} fontSize='11.5' fontWeight='700' fill={ink}>最终净额</text>
      <text data-claude-text-id='net-sum' x='32' y={py + 28} fill={quiet}>合计为 0</text>
      {nets.map((n, i) => <g>{pill(i)}<text data-claude-text-id={`net-${n.id}`} x={cx(i)} y={py + 14} textAnchor='middle' fontSize='11' fontWeight='700' fill={ink}>{n.v}</text><text data-claude-text-id={`net-${n.id}-d1`} x={cx(i)} y={py + 36} textAnchor='middle' fontSize='9.5' fill={quiet}>{n.d1}</text>{n.d2 ? <text data-claude-text-id={`net-${n.id}-d2`} x={cx(i)} y={py + 49} textAnchor='middle' fontSize='9.5' fill={quiet}>{n.d2}</text> : null}</g>)}
    </g>
    <text data-claude-text-id='takeaway' x='24' y='636' fontSize='10.5' fill={quiet}>授权和清算都没有转账；交换费也不是一笔转账，而是发卡行结算时少付的 1.80</text>
    <text data-claude-text-id='takeaway-2' x='24' y='652' fontSize='10.5' fill={quiet}>100 美元最后分成四份：商户 97.50，发卡行 1.80，收单行 0.57，卡组织 0.13</text>
  </svg>;
};
