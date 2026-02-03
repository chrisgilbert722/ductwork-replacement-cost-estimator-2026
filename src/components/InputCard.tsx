import { DuctworkInput } from '../logic/ductworkCalculations';

interface InputCardProps {
    values: DuctworkInput;
    onChange: (values: DuctworkInput) => void;
}

export default function InputCard({ values, onChange }: InputCardProps) {
    const handleChange = (field: keyof DuctworkInput, value: string) => {
        onChange({ ...values, [field]: value });
    };

    return (
        <div className="card">
            <div className="form-group">
                <label htmlFor="homeSize">Home Size</label>
                <select
                    id="homeSize"
                    value={values.homeSize}
                    onChange={(e) => handleChange('homeSize', e.target.value)}
                >
                    <option value="small">&lt; 1,500 sq ft</option>
                    <option value="medium">1,500 – 2,500 sq ft</option>
                    <option value="large">2,500+ sq ft</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="stories">Number of Stories</label>
                <select
                    id="stories"
                    value={values.stories}
                    onChange={(e) => handleChange('stories', e.target.value)}
                >
                    <option value="one">1 Story</option>
                    <option value="two">2+ Stories</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="ductType">Duct Material Type</label>
                <select
                    id="ductType"
                    value={values.ductType}
                    onChange={(e) => handleChange('ductType', e.target.value)}
                >
                    <option value="flexible">Flexible Duct</option>
                    <option value="sheetMetal">Sheet Metal</option>
                    <option value="fiberglass">Fiberglass Duct Board</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="accessibility">Accessibility</label>
                <select
                    id="accessibility"
                    value={values.accessibility}
                    onChange={(e) => handleChange('accessibility', e.target.value)}
                >
                    <option value="easy">Easy (open attic/basement)</option>
                    <option value="moderate">Moderate (some tight spaces)</option>
                    <option value="difficult">Difficult (crawl spaces, walls)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="newSystem">New HVAC System Install</label>
                <select
                    id="newSystem"
                    value={values.newSystem}
                    onChange={(e) => handleChange('newSystem', e.target.value)}
                >
                    <option value="no">No (ductwork only)</option>
                    <option value="yes">Yes (full system replacement)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="region">Region</label>
                <select
                    id="region"
                    value={values.region}
                    onChange={(e) => handleChange('region', e.target.value)}
                >
                    <option value="low">Low-Cost Area</option>
                    <option value="average">Average Cost Area</option>
                    <option value="high">High-Cost Metro</option>
                </select>
            </div>
        </div>
    );
}
