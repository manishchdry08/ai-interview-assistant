
import { createContext, useState, useMemo } from "react";

export const InterviewContext = createContext();

export const InterviewProvider = ({ children }) => {
    const [loading, setLoading] = useState(false);
    const [report, setReport] = useState(null);
    const [reports, setReports] = useState([]);

    // Reset interview data
    const resetInterview = () => {
        setLoading(false);
        setReport(null);
    };

    const contextValue = useMemo(() => ({
        loading,
        setLoading,
        report,
        setReport,
        reports,
        setReports,
        resetInterview
    }), [loading, report, reports]);

    return (
        <InterviewContext.Provider value={contextValue}>
            {children}
        </InterviewContext.Provider>
    );
};
