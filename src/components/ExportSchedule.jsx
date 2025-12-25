import { motion } from 'framer-motion';

const ScheduleRow = ({ vessel, dest, etd, eta, status, delay }) => (
    <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay }}
        style={{
            display: 'grid',
            gridTemplateColumns: '1.5fr 1.5fr 1fr 1fr 1fr',
            padding: '1rem',
            borderBottom: '1px solid rgba(255,255,255,0.05)',
            fontSize: '0.9rem',
            alignItems: 'center',
            color: '#ccc'
        }}
    >
        <div style={{ color: 'white', fontWeight: 'bold' }}>{vessel}</div>
        <div>{dest}</div>
        <div>{etd}</div>
        <div>{eta}</div>
        <div>
            <span style={{
                padding: '4px 10px',
                borderRadius: '4px',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                background: status === 'Open' ? 'rgba(76, 175, 80, 0.2)' : status === 'Closing' ? 'rgba(255, 152, 0, 0.2)' : 'rgba(244, 67, 54, 0.2)',
                color: status === 'Open' ? '#4caf50' : status === 'Closing' ? '#rff9800' : '#f44336'
            }}>
                {status}
            </span>
        </div>
    </motion.div>
);

const ExportSchedule = () => {
    return (
        <div style={{
            background: '#0d1520',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
        }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, color: 'white', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ color: 'var(--color-primary)' }}>✈</span> PORT DEPARTURES
                </h3>
                <div style={{ fontSize: '0.8rem', color: '#666' }}>LIVE FEED - VOC PORT (TUTICORIN)</div>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: '1.5fr 1.5fr 1fr 1fr 1fr',
                padding: '1rem',
                background: 'rgba(255,255,255,0.02)',
                fontSize: '0.8rem',
                fontWeight: 'bold',
                color: '#666',
                textTransform: 'uppercase',
                letterSpacing: '1px'
            }}>
                <div>Vessel Name</div>
                <div>Destination Hub</div>
                <div>ETD</div>
                <div>ETA</div>
                <div>Status</div>
            </div>

            <ScheduleRow vessel="MSC TIA II" dest="Jebel Ali, UAE" etd="27 Oct" eta="02 Nov" status="Closing" delay={0.1} />
            <ScheduleRow vessel="CMA CGM ATTILA" dest="Klang, Malaysia" etd="29 Oct" eta="05 Nov" status="Open" delay={0.2} />
            <ScheduleRow vessel="WAN HAI 512" dest="Singapore" etd="31 Oct" eta="07 Nov" status="Open" delay={0.3} />
            <ScheduleRow vessel="MAERSK SELETAR" dest="Salalah, Oman" etd="02 Nov" eta="06 Nov" status="Scheduled" delay={0.4} />

            <div style={{ padding: '1rem', textAlign: 'center', fontSize: '0.8rem', color: '#555', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                *Schedules subject to change by shipping lines. Contact for blocking.
            </div>
        </div>
    );
};

export default ExportSchedule;
