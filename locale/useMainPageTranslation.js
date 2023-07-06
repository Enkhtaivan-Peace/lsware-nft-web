import React from "react";
import { useIntl } from "react-intl";

function useMainPageTranslation() {
  const intl = useIntl();
  const registrationRights = intl.formatMessage({
    id: "page.main.service.registrationRights"
  });
  const registrationRightsText = intl.formatMessage({
    id: "page.main.service.registrationRightsText"
  });
  const ownershipTransaction = intl.formatMessage({
    id: "page.main.service.ownershipTransaction"
  });
  const ownershipTransactionText = intl.formatMessage({
    id: "page.main.service.ownershipTransactionText"
  });
  const copyrightTransaction = intl.formatMessage({
    id: "page.main.service.copyrightTransaction"
  });
  const copyrightTransactionText = intl.formatMessage({
    id: "page.main.service.copyrightTransactionText"
  });
  const depositWithdrawalManage = intl.formatMessage({
    id: "page.main.service.depositWithdrawalManage"
  });
  const depositWithdrawalManageText = intl.formatMessage({
    id: "page.main.service.depositWithdrawalManageText"
  });

  return {
    registrationRights,
    registrationRightsText,
    ownershipTransaction,
    ownershipTransactionText,
    copyrightTransaction,
    copyrightTransactionText,
    depositWithdrawalManage,
    depositWithdrawalManageText
  };
}

export default useMainPageTranslation;
