import { DuctworkResult } from '../logic/ductworkCalculations';

interface BreakdownTableProps {
    result: DuctworkResult;
}

export default function BreakdownTable({ result }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Category</th>
                        <th>Low Estimate</th>
                        <th>High Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Base Ductwork</td>
                        <td>{formatCurrency(result.baseLow)}</td>
                        <td>{formatCurrency(result.baseHigh)}</td>
                    </tr>
                    {(result.materialLow > 0 || result.materialHigh > 0) && (
                        <tr>
                            <td>Material Upgrade</td>
                            <td>{formatCurrency(result.materialLow)}</td>
                            <td>{formatCurrency(result.materialHigh)}</td>
                        </tr>
                    )}
                    {(result.accessLow > 0 || result.accessHigh > 0) && (
                        <tr>
                            <td>Accessibility Surcharge</td>
                            <td>{formatCurrency(result.accessLow)}</td>
                            <td>{formatCurrency(result.accessHigh)}</td>
                        </tr>
                    )}
                    {result.storySurcharge > 0 && (
                        <tr>
                            <td>Multi-Story Surcharge</td>
                            <td colSpan={2} style={{ textAlign: 'center' }}>~{formatCurrency(result.storySurcharge)} included</td>
                        </tr>
                    )}
                    {result.systemTieIn > 0 && (
                        <tr>
                            <td>New HVAC System Tie-In</td>
                            <td colSpan={2} style={{ textAlign: 'center' }}>~{formatCurrency(result.systemTieIn)} included</td>
                        </tr>
                    )}
                    <tr style={{ fontWeight: 600 }}>
                        <td>Total Estimated Cost</td>
                        <td>{formatCurrency(result.totalLow)}</td>
                        <td>{formatCurrency(result.totalHigh)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
