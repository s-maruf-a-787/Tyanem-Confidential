// src/pages/AccountPage.jsx
import React, { useState, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { 
    DollarSign, TrendingUp, CircleAlert, CircleCheck, Clock, Wallet, CreditCard, PiggyBank, ChartBarBig
} from 'lucide-react';
import { teamMembers } from '../data/team';
import {personalData} from '../data/accountData';
import SettingsCard from '../components/ui/SettingsCard';
import Option from '../components/ui/RoleSelectionCard';



const AccountSummaryCard = ({ title, value, icon: Icon, className = '', valueColor = 'text-foreground' }) => {
    const formatCurrency = (amount) => {
        return `৳ ${new Intl.NumberFormat('en-US', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(amount)}`;
    };

    return (
        <div className={`bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300 ${className}`}>
            <div className="flex items-center justify-between">
                <div className="flex-1">
                    <h3 className="text-lg font-medium text-muted-foreground mb-1">{title}</h3>
                    <p className={`text-3xl font-bold ${valueColor}`}>
                        {formatCurrency(value)}
                    </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                    <div className={`p-3 rounded-lg ${
                        title.includes('Payable') ? 'bg-orange-100 dark:bg-orange-900/20' :
                        title.includes('Paid') ? 'bg-green-100 dark:bg-orange-900/20' :
                        title.includes('Revenue') ? 'bg-blue-100 dark:bg-blue-900/20' :
                        'bg-red-100 dark:bg-red-900/20'
                    }`}>
                        <Icon className={`w-6 h-6 ${
                            title.includes('Payable') ? 'text-orange-600 dark:text-orange-400' :
                            title.includes('Paid') ? 'text-green-600 dark:text-green-400' :
                            title.includes('Revenue') ? 'text-blue-600 dark:text-blue-400' :
                            'text-red-600 dark:text-red-400'
                        }`} />
                    </div>
                </div>
            </div>
        </div>
    );
};

const TransactionItem = ({ transaction}) => {
    const getTransactionIcon = (type) => {
        switch (type) {
            case 'revenue': return TrendingUp;
            case 'paid': return CircleCheck;
            default: return DollarSign;
        }
    };

    const getTransactionColor = (type) => {
        switch (type) {
            case 'paid': return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20';
            case 'revenue': return 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/20';
            default: return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/20';
        }
    };

    const Icon = getTransactionIcon(transaction.type);
    const colorClasses = getTransactionColor(transaction.type);

    return (
        <div className="flex items-center justify-between p-4 bg-card border border-border rounded-lg hover:shadow-sm transition-shadow">
            <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg ${colorClasses}`}>
                    <Icon className="w-4 h-4" />
                </div>
                <div>
                    <h4 className="font-medium text-foreground">{transaction.description}</h4>
                    <p className="text-sm text-muted-foreground">{transaction.date}</p>
                </div>
            </div>
            <div className="text-right">
                <p className={`font-semibold ${
                    transaction.type === 'revenue' ? 'text-blue-600 dark:text-blue-400' :
                    transaction.type === 'paid' ? 'text-green-600 dark:text-green-400' :
                    'text-gray-600 dark:text-gray-400'
                }`}>
                    {transaction.type === 'revenue' ? '+' : transaction.type === 'paid' ? '-' : '#####'}
                    ৳ {transaction.amount.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground capitalize">{transaction.type}</p>
            </div>
        </div>
    );
};



const AccountPage = () => {
    const [selectedRole, setSelectedRole] = useState('founder');
    const [visibleTransactions, setVisibleTransactions] = useState(6);

    const currentPersonalData = useMemo(() => {
        return personalData[selectedRole] || personalData.founder;
    }, [selectedRole]);

        // calculated the total Due
    const totalDue = useMemo(() => {
        return (currentPersonalData.totalPayable - currentPersonalData.totalPaid);
    }, [currentPersonalData]);

        // calculated the total Deposit
//     const totalDeposit = useMemo(() => {
//         return (

//         )
//     }
// )

        // Sort transactions by ID in descending order (highest to lowest)
    const sortedTransactions = useMemo(() => {
        return [...currentPersonalData.transactions].sort((a, b) => b.id - a.id);
    }, [currentPersonalData.transactions]);

    // Get displayed transactions based on visible count
    const displayedTransactions = useMemo(() => {
        return sortedTransactions.slice(0, visibleTransactions);
    }, [sortedTransactions, visibleTransactions]);

    const handleRoleChange = useCallback((roleValue) => {
        setSelectedRole(roleValue);
        setVisibleTransactions(6); // Reset pagination when role changes
    }, []);

    const handleScroll = useCallback((e) => {
        const { scrollTop, scrollHeight, clientHeight } = e.target;
        const isNearBottom = scrollTop + clientHeight >= scrollHeight - 10;
        
        if (isNearBottom && visibleTransactions < sortedTransactions.length) {
            setVisibleTransactions(prev => Math.min(prev + 6, sortedTransactions.length));
        }
    }, [visibleTransactions, sortedTransactions.length]);

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0 }} className="space-y-6 sm:space-y-8 p-4 sm:p-6 lg:p-8">
            {/* Role Selection */}
            <Option
                title="Account Overview"
                description="Select a role to view detailed financial information"
                icon={Wallet}
                options={teamMembers}
                selectedRole={selectedRole}
                onSelectionChange={handleRoleChange}
                layout="grid"
                className="w-full"
            />

            {/* Account Summary Cards */}
            <SettingsCard title={`${currentPersonalData.role} Financial Stats`} icon={ChartBarBig}>
                <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    <AccountSummaryCard
                        title="Total Payable"
                        value={currentPersonalData.totalPayable}
                        icon={Clock}
                        valueColor="text-orange-600 dark:text-orange-400"
                    />
                    <AccountSummaryCard
                        title="Total Paid"
                        value={currentPersonalData.totalPaid}
                        icon={CircleCheck}
                        valueColor="text-green-600 dark:text-green-400"
                    />
                    <AccountSummaryCard
                        title="Total Due"
                        value={totalDue} 
                        icon={CircleAlert}
                        valueColor="text-red-600 dark:text-red-400"
                    />
                    <AccountSummaryCard
                        title="Total Revenue"
                        value={currentPersonalData.totalRevenue}
                        icon={TrendingUp}
                        valueColor="text-blue-600 dark:text-blue-400"
                    />
                </div>
            </SettingsCard>

            {/* Recent Transactions */}
            <SettingsCard title="Recent Transactions" icon={CreditCard}>
                {sortedTransactions.length === 0 ? (
                    <div className="text-center py-12">
                        <PiggyBank className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                        <p className="text-lg font-medium text-foreground mb-2">No Transactions Found</p>
                        <p className="text-sm text-muted-foreground">
                            No transactions found for {currentPersonalData.role} role
                        </p>
                    </div>
                ) : (
                    <>
                        <div 
                            className="space-y-3 sm:space-y-4 max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent"
                            onScroll={handleScroll}
                        >
                            {displayedTransactions.map((transaction) => (
                                <TransactionItem 
                                    key={transaction.id} 
                                    transaction={transaction}
                                />
                            ))}
                        </div>
                        
                        {/* Transaction Summary Footer */}
                        <div className="mt-6 pt-4 border-t border-border">
                            <div className="flex justify-between items-center text-sm">
                                <span></span>
                                <span className="text-muted-foreground">
                                    Sorted by Latest First
                                </span>
                            </div>
                        </div>
                    </>
                )}
            </SettingsCard>
        </motion.div>
    );
};

export default AccountPage;