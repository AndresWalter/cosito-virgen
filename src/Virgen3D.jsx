import React, { useState, useEffect } from 'react';
import VirgenImage from './VirgenImage';
import VirgenModel from './VirgenModel';

const Virgen3D = ({ humidity, loading, autoRotate }) => {
    const [useModel, setUseModel] = useState(true);

    const handleModelError = () => {
        console.log("Virgen3D: Fallback a modo imagen.");
        setUseModel(false);
    };

    if (useModel) {
        return (
            <VirgenModel
                humidity={humidity}
                loading={loading}
                autoRotate={autoRotate}
                onError={handleModelError}
            />
        );
    }

    return <VirgenImage humidity={humidity} loading={loading} />;
};

export default Virgen3D;
