import { Button } from "@/components/ui/inputs";
import { ScreenLayout, VerticalScrollView } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { BottomSheet } from "@/components/ui/overlay";
import { PaymentMethodDetails, PaymentMethodsList } from "./components";
import styles from "./PaymentMethodsScreen.styles";
import usePaymentMethodsScreen from "./usePaymentMethodsScreen";
const PaymentMethodsScreen = () => {
  const {
    t,
    direction,
    router,
    selectedPaymentMethodId,
    defaultPaymentMethodId,
    paymentMethodsList,
    selectedPaymentMethodInfo,
    paymentBottomSheetRef,
    paymentMethodOpenFullInfoHandler,
    paymentBottomSheetDismissHandler,
    setPaymentMethodAsDefaultHandler,
    deletePaymentMethodHandler,
  } = usePaymentMethodsScreen();

  return (
    <>
      <ScreenLayout
        renderTopBar={() => (
          <TopBar title={t("common_paymentMethods")} goBack />
        )}
      >
        <VerticalScrollView>
          <PaymentMethodsList
            style={styles.list}
            items={paymentMethodsList}
            selectedItem={selectedPaymentMethodId}
            defaultItem={defaultPaymentMethodId}
            onPress={(id) => {
              paymentMethodOpenFullInfoHandler(id);
            }}
          />
        </VerticalScrollView>
        <Button
          title={t("common_addNewCard")}
          onPress={() => {
            router.push("/account/addNewPaymentMethod");
          }}
        />
      </ScreenLayout>
      <BottomSheet
        ref={paymentBottomSheetRef}
        bottomSheetProps={{
          snapPoints: [direction === "rtl" ? "45%" : "42%"],
          onDismiss: paymentBottomSheetDismissHandler,
        }}
        title={t("account_paymentDetailTitle")}
      >
        <BottomSheet.Content>
          {selectedPaymentMethodInfo && (
            <PaymentMethodDetails
              cardType={selectedPaymentMethodInfo?.cardType}
              cardNumber={selectedPaymentMethodInfo?.cardNumber}
              expiryDate={selectedPaymentMethodInfo?.expiryDate}
              cardHolderName={selectedPaymentMethodInfo?.cardHolderName}
              setAsDefaultHandler={() =>
                setPaymentMethodAsDefaultHandler(selectedPaymentMethodInfo?.id)
              }
              deleteHandler={() =>
                deletePaymentMethodHandler(selectedPaymentMethodInfo?.id)
              }
            />
          )}
        </BottomSheet.Content>
      </BottomSheet>
    </>
  );
};

export default PaymentMethodsScreen;
