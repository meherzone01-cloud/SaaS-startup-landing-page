import { createContext, useContext, useRef, useState } from "react";
import {
  demoDistributor,
  initialVerificationRequests,
  initialWithdrawals
} from "../data/portal.js";

const DemoStoreContext = createContext(null);

const todayISO = () => new Date().toISOString().slice(0, 10);

export const DemoStoreProvider = ({ children }) => {
  const [distributorBalance, setDistributorBalance] = useState(842.5);
  const [withdrawals, setWithdrawals] = useState(initialWithdrawals);
  const [verificationRequests, setVerificationRequests] = useState(initialVerificationRequests);
  const nextWithdrawalId = useRef(2047);

  const requestWithdrawal = ({ amount, method }) => {
    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return { ok: false, error: "Enter a valid withdrawal amount." };
    }

    const roundedAmount = Number(numericAmount.toFixed(2));

    if (roundedAmount < 50) {
      return { ok: false, error: "The minimum demo withdrawal is $50.00." };
    }

    if (roundedAmount > distributorBalance) {
      return { ok: false, error: "Amount exceeds your available balance." };
    }

    const request = {
      id: `WR-${nextWithdrawalId.current}`,
      partnerId: demoDistributor.id,
      partnerName: demoDistributor.name,
      amount: roundedAmount,
      method,
      requestedAt: todayISO(),
      status: "Pending review"
    };

    nextWithdrawalId.current += 1;
    setWithdrawals((prev) => [request, ...prev]);
    setDistributorBalance((prev) => Number((prev - roundedAmount).toFixed(2)));
    return { ok: true, request };
  };

  const updateWithdrawalStatus = (id, status) => {
    const target = withdrawals.find((request) => request.id === id);
    if (!target || target.status === status) {
      return;
    }

    setWithdrawals((prev) =>
      prev.map((request) => {
        if (request.id !== id) {
          return request;
        }
        if (status === "Rejected") {
          return {
            ...request,
            status,
            note: "Rejected in demo admin review. Amount returned to balance."
          };
        }
        return { ...request, status, note: "" };
      })
    );

    if (status === "Rejected" && target.partnerId === demoDistributor.id) {
      setDistributorBalance((prev) => Number((prev + target.amount).toFixed(2)));
    }
  };

  const submitVerification = ({ legalName, country, idType }) => {
    setVerificationRequests((prev) =>
      prev.map((request) =>
        request.partnerId === demoDistributor.id
          ? {
              ...request,
              name: legalName,
              country,
              idType,
              submittedAt: todayISO(),
              status: "In review",
              note: "Packet submitted by distributor. Awaiting reviewer sign-off."
            }
          : request
      )
    );
  };

  const updateVerificationStatus = (id, status) => {
    setVerificationRequests((prev) =>
      prev.map((request) => {
        if (request.id !== id) {
          return request;
        }
        if (status === "Approved") {
          return {
            ...request,
            status,
            note: "Identity and tax details confirmed (demo)."
          };
        }
        if (status === "Rejected") {
          return {
            ...request,
            status,
            note: "Documents need attention. Please resubmit in the distributor workspace."
          };
        }
        return { ...request, status };
      })
    );
  };

  const partnerVerification = verificationRequests.find(
    (request) => request.partnerId === demoDistributor.id
  );
  const partnerWithdrawals = withdrawals.filter(
    (request) => request.partnerId === demoDistributor.id
  );

  return (
    <DemoStoreContext.Provider
      value={{
        distributorBalance,
        withdrawals,
        verificationRequests,
        partnerWithdrawals,
        partnerVerification,
        requestWithdrawal,
        updateWithdrawalStatus,
        submitVerification,
        updateVerificationStatus
      }}
    >
      {children}
    </DemoStoreContext.Provider>
  );
};

export const useDemoStore = () => {
  const context = useContext(DemoStoreContext);
  if (!context) {
    throw new Error("useDemoStore must be used inside DemoStoreProvider");
  }
  return context;
};
