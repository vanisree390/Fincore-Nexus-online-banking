import {
    Users,
    WalletCards,
    ArrowLeftRight,
    HandCoins,
    CreditCard,
    TrendingUp,
    TrendingDown,
    MoreHorizontal,
    ArrowUpRight,
    ArrowDownLeft,
    Activity,
    CheckCircle2,
    Clock3,
} from "lucide-react";

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

import { Link } from "react-router-dom";
import BankingLayout from "../components/layout/BankingLayout";
import "./Dashboard.css";

const transactionData = [
    { month: "Jan", amount: 420000 },
    { month: "Feb", amount: 510000 },
    { month: "Mar", amount: 470000 },
    { month: "Apr", amount: 620000 },
    { month: "May", amount: 580000 },
    { month: "Jun", amount: 710000 },
    { month: "Jul", amount: 680000 },
    { month: "Aug", amount: 790000 },
];

const transactions = [
    {
        name: "Priya Sharma",
        type: "Money Transfer",
        date: "08 Aug 2026, 08:42 AM",
        amount: "+ ₹45,000",
        status: "Completed",
        incoming: true,
    },
    {
        name: "Rahul Kumar",
        type: "Account Payment",
        date: "08 Aug 2026, 08:15 AM",
        amount: "- ₹12,500",
        status: "Completed",
        incoming: false,
    },
    {
        name: "Ananya Reddy",
        type: "Loan Repayment",
        date: "07 Aug 2026, 06:32 PM",
        amount: "+ ₹28,750",
        status: "Completed",
        incoming: true,
    },
    {
        name: "Suresh Babu",
        type: "Fund Transfer",
        date: "07 Aug 2026, 03:21 PM",
        amount: "- ₹8,400",
        status: "Pending",
        incoming: false,
    },
    {
        name: "Kavya Rao",
        type: "Payment Received",
        date: "07 Aug 2026, 11:48 AM",
        amount: "+ ₹75,000",
        status: "Completed",
        incoming: true,
    },
];

function Dashboard() {
    return (
        <BankingLayout activePath="/dashboard">

            <div className="dashboard-page">

                {/* HEADER */}

                <div className="dashboard-header">

                    <div>
            <span className="dashboard-eyebrow">
              FINCORE NEXUS / OVERVIEW
            </span>

                        <h1>Good morning, Admin 👋</h1>

                        <p>
                            Here's what's happening across your banking platform today.
                        </p>
                    </div>

                    <div className="dashboard-date">
                        <span>Saturday</span>
                        <strong>08 August 2026</strong>
                    </div>

                </div>

                {/* SERVICE STATUS */}

                <div className="system-status">

                    <div className="system-status-left">
                        <div className="system-pulse"></div>

                        <div>
                            <strong>All systems operational</strong>
                            <span>
                Customer, Account, Transaction, Loan & Payment services
                are running normally.
              </span>
                        </div>
                    </div>

                    <div className="system-health">
                        <Activity size={16} />
                        <strong>99.99%</strong>
                        <span>Uptime</span>
                    </div>

                </div>

                {/* STAT CARDS */}

                <div className="dashboard-stat-grid">

                    <StatCard
                        icon={<Users size={21} />}
                        title="Total Customers"
                        value="128,450"
                        change="+12.8%"
                        positive
                        subtitle="vs last month"
                        iconClass="purple"
                    />

                    <StatCard
                        icon={<WalletCards size={21} />}
                        title="Active Accounts"
                        value="186,720"
                        change="+8.4%"
                        positive
                        subtitle="vs last month"
                        iconClass="blue"
                    />

                    <StatCard
                        icon={<ArrowLeftRight size={21} />}
                        title="Transactions"
                        value="2.84M"
                        change="+18.2%"
                        positive
                        subtitle="this month"
                        iconClass="green"
                    />

                    <StatCard
                        icon={<HandCoins size={21} />}
                        title="Active Loans"
                        value="24,681"
                        change="-2.4%"
                        positive={false}
                        subtitle="vs last month"
                        iconClass="orange"
                    />

                </div>

                {/* CHART + BALANCE */}

                <div className="dashboard-main-grid">

                    <div className="dashboard-panel transaction-chart-panel">

                        <div className="panel-header">

                            <div>
                <span className="panel-label">
                  TRANSACTION ACTIVITY
                </span>

                                <h2>Transaction volume</h2>
                            </div>

                            <button className="period-button">
                                Last 8 months
                                <span>⌄</span>
                            </button>

                        </div>

                        <div className="chart-summary">

                            <div>
                                <strong>₹79.2L</strong>
                                <span>
                  <TrendingUp size={14} />
                  14.8% compared to previous period
                </span>
                            </div>

                        </div>

                        <div className="transaction-chart">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={transactionData}>

                                    <defs>
                                        <linearGradient
                                            id="transactionGradient"
                                            x1="0"
                                            y1="0"
                                            x2="0"
                                            y2="1"
                                        >
                                            <stop
                                                offset="0%"
                                                stopOpacity={0.25}
                                            />

                                            <stop
                                                offset="100%"
                                                stopOpacity={0}
                                            />
                                        </linearGradient>
                                    </defs>

                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        vertical={false}
                                        stroke="#e9edf3"
                                    />

                                    <XAxis
                                        dataKey="month"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: "#94a3b8", fontSize: 12 }}
                                    />

                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: "#94a3b8", fontSize: 11 }}
                                        tickFormatter={(value) => `₹${value / 1000}K`}
                                    />

                                    <Tooltip
                                        formatter={(value) =>
                                            `₹${Number(value).toLocaleString("en-IN")}`
                                        }
                                    />

                                    <Area
                                        type="monotone"
                                        dataKey="amount"
                                        stroke="#635bff"
                                        strokeWidth={3}
                                        fill="url(#transactionGradient)"
                                    />

                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                    </div>

                    {/* BALANCE */}

                    <div className="dashboard-panel balance-panel">

                        <div className="panel-header">

                            <div>
                <span className="panel-label">
                  PLATFORM BALANCE
                </span>

                                <h2>Financial overview</h2>
                            </div>

                            <MoreHorizontal size={20} />

                        </div>

                        <div className="total-balance">
                            <span>Total managed funds</span>

                            <strong>₹84,72,18,450</strong>

                            <small>
                                <TrendingUp size={13} />
                                11.4% from previous month
                            </small>
                        </div>

                        <div className="balance-items">

                            <BalanceItem
                                title="Deposits"
                                amount="₹52.4 Cr"
                                percentage="61.8%"
                                className="deposit"
                            />

                            <BalanceItem
                                title="Loans Outstanding"
                                amount="₹21.7 Cr"
                                percentage="25.6%"
                                className="loan"
                            />

                            <BalanceItem
                                title="Payments"
                                amount="₹10.6 Cr"
                                percentage="12.6%"
                                className="payment"
                            />

                        </div>

                        <Link to="/accounts" className="view-details">
                            View account analytics
                            <ArrowUpRight size={16} />
                        </Link>

                    </div>

                </div>

                {/* RECENT TRANSACTIONS + SERVICES */}

                <div className="dashboard-bottom-grid">

                    <div className="dashboard-panel recent-panel">

                        <div className="panel-header">

                            <div>
                <span className="panel-label">
                  ACTIVITY
                </span>

                                <h2>Recent transactions</h2>
                            </div>

                            <Link to="/transactions" className="panel-link">
                                View all
                                <ArrowUpRight size={15} />
                            </Link>

                        </div>

                        <div className="transaction-list">

                            {transactions.map((transaction, index) => (
                                <TransactionRow
                                    key={index}
                                    transaction={transaction}
                                />
                            ))}

                        </div>

                    </div>

                    {/* SERVICE HEALTH */}

                    <div className="dashboard-panel service-health-panel">

                        <div className="panel-header">

                            <div>
                <span className="panel-label">
                  MICROSERVICES
                </span>

                                <h2>Service health</h2>
                            </div>

                            <Activity size={19} />

                        </div>

                        <ServiceStatus
                            name="Customer Service"
                            port="8081"
                            status="Operational"
                        />

                        <ServiceStatus
                            name="Account Service"
                            port="8082"
                            status="Operational"
                        />

                        <ServiceStatus
                            name="Transaction Service"
                            port="8083"
                            status="Operational"
                        />

                        <ServiceStatus
                            name="Loan Service"
                            port="8084"
                            status="Operational"
                        />

                        <ServiceStatus
                            name="Payment Service"
                            port="8085"
                            status="Operational"
                        />

                        <div className="eureka-status">
                            <div className="eureka-icon">
                                ✓
                            </div>

                            <div>
                                <strong>Eureka Discovery</strong>
                                <span>Service registry connected</span>
                            </div>

                            <span className="eureka-online">
                ONLINE
              </span>
                        </div>

                    </div>

                </div>

                {/* QUICK ACTIONS */}

                <div className="quick-actions">

                    <div className="quick-heading">
            <span className="panel-label">
              QUICK ACTIONS
            </span>

                        <h2>Manage your banking platform</h2>
                    </div>

                    <div className="quick-grid">

                        <QuickAction
                            icon={<Users size={20} />}
                            title="Manage Customers"
                            text="View and manage customer profiles"
                            link="/customers"
                        />

                        <QuickAction
                            icon={<WalletCards size={20} />}
                            title="Manage Accounts"
                            text="View accounts and balances"
                            link="/accounts"
                        />

                        <QuickAction
                            icon={<CreditCard size={20} />}
                            title="Process Payments"
                            text="Monitor payment operations"
                            link="/payments"
                        />

                        <QuickAction
                            icon={<HandCoins size={20} />}
                            title="Manage Loans"
                            text="Review loan applications"
                            link="/loans"
                        />

                    </div>

                </div>

            </div>

        </BankingLayout>
    );
}


/* STAT CARD */

function StatCard({
                      icon,
                      title,
                      value,
                      change,
                      positive,
                      subtitle,
                      iconClass,
                  }) {
    return (
        <div className="stat-card">

            <div className="stat-card-top">

                <div className={`stat-icon ${iconClass}`}>
                    {icon}
                </div>

                <span className={positive ? "positive" : "negative"}>
          {positive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                    {change}
        </span>

            </div>

            <span className="stat-title">{title}</span>

            <strong className="stat-value">{value}</strong>

            <span className="stat-subtitle">{subtitle}</span>

        </div>
    );
}


/* BALANCE ITEM */

function BalanceItem({
                         title,
                         amount,
                         percentage,
                         className,
                     }) {
    return (
        <div className="balance-item">

            <div className="balance-item-info">

                <div className={`balance-dot ${className}`}></div>

                <span>{title}</span>

                <strong>{amount}</strong>

            </div>

            <span className="balance-percentage">
        {percentage}
      </span>

        </div>
    );
}


/* TRANSACTION */

function TransactionRow({ transaction }) {
    return (
        <div className="transaction-row">

            <div
                className={`transaction-avatar ${
                    transaction.incoming ? "incoming" : "outgoing"
                }`}
            >
                {transaction.incoming ? (
                    <ArrowDownLeft size={17} />
                ) : (
                    <ArrowUpRight size={17} />
                )}
            </div>

            <div className="transaction-person">

                <strong>{transaction.name}</strong>

                <span>{transaction.type}</span>

            </div>

            <div className="transaction-date">
                {transaction.date}
            </div>

            <strong
                className={
                    transaction.incoming
                        ? "transaction-incoming"
                        : "transaction-outgoing"
                }
            >
                {transaction.amount}
            </strong>

            <span
                className={`transaction-status ${
                    transaction.status === "Completed"
                        ? "completed"
                        : "pending"
                }`}
            >
        {transaction.status}
      </span>

        </div>
    );
}


/* SERVICE */

function ServiceStatus({
                           name,
                           port,
                           status,
                       }) {
    return (
        <div className="service-status-row">

            <div className="service-status-icon">
                <CheckCircle2 size={16} />
            </div>

            <div className="service-status-info">
                <strong>{name}</strong>
                <span>Port {port}</span>
            </div>

            <div className="service-status-right">
                <span className="service-status-dot"></span>
                {status}
            </div>

        </div>
    );
}


/* QUICK ACTION */

function QuickAction({
                         icon,
                         title,
                         text,
                         link,
                     }) {
    return (
        <Link to={link} className="quick-action">

            <div className="quick-action-icon">
                {icon}
            </div>

            <div>
                <strong>{title}</strong>
                <span>{text}</span>
            </div>

            <ArrowUpRight
                size={17}
                className="quick-arrow"
            />

        </Link>
    );
}

export default Dashboard;