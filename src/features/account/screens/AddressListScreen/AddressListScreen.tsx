import { Button } from "@/components/ui/inputs";
import { ScreenLayout, VerticalScrollView } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { BottomSheet } from "@/components/ui/overlay/";
import addressesList from "@/mockData/addresses";
import styles from "./AddressListScreen.styles";
import AddressDetails from "./components/AddressDetails/AddressDetails";
import AddressesList from "./components/AddressesList/AddressesList";
import useAddressListScreen from "./useAddressListScreen";

export default function AddressListScreen() {
  const {
    t,
    direction,
    router,
    defaultAddressId,
    selectedAddressId,
    addressBottomSheetRef,
    AddressOpenFullInfoHandler,
    addressBottomSheetDismissHandler,
    selectedAddressInfo,
    deleteAddressHandler,
    editAddressHandler,
    setAddressAsDefaultHandler,
  } = useAddressListScreen();

  return (
    <>
      <ScreenLayout
        renderTopBar={() => <TopBar title={t("account_addressTitle")} goBack />}
      >
        <VerticalScrollView>
          <AddressesList
            style={styles.list}
            items={addressesList}
            selectedItem={selectedAddressId}
            defaultItem={defaultAddressId}
            onPress={AddressOpenFullInfoHandler}
          />
        </VerticalScrollView>
        <Button
          title={t("account_addAddressTitle")}
          onPress={() => {
            router.push("/account/addNewAddress");
          }}
        />
      </ScreenLayout>
      <BottomSheet
        ref={addressBottomSheetRef}
        bottomSheetProps={{
          snapPoints: [direction === "rtl" ? "65%" : "59%"],
          onDismiss: addressBottomSheetDismissHandler,
        }}
        title={t("account_addressDetailTitle")}
      >
        <BottomSheet.Content>
          {selectedAddressInfo && (
            <AddressDetails
              type={selectedAddressInfo.type}
              governorate={selectedAddressInfo.governorate}
              streetName={selectedAddressInfo.streetName}
              buildingNum={selectedAddressInfo.buildingNum}
              city={selectedAddressInfo.city}
              floorNum={selectedAddressInfo.floorNum}
              landMark={selectedAddressInfo.landMark}
              editHandler={editAddressHandler}
              deleteHandler={deleteAddressHandler}
              setAsDefaultHandler={setAddressAsDefaultHandler}
            />
          )}
        </BottomSheet.Content>
      </BottomSheet>
    </>
  );
}
