import { BottomSheet } from "@/components/ui/overlay/";
import { Button } from "@/components/ui/inputs";
import { ScreenLayout, VerticalScrollView } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import AddressDetails from "./components/AddressDetails/AddressDetails";
import AddressesList from "./components/AddressesList/AddressesList";
import addressesList from "@/mockData/addresses";
import styles from "./addressListScreenStyles";
import useAddressListScreen from "./useAddressListScreen";

export default function AddressListScreen() {
  const {
    t,
    router,
    selectedItemId,
    addressBottomSheetRef,
    AddressOpenFullInfoHandler,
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
            selectedItem={selectedItemId}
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
        bottomSheetProps={{ snapPoints: ["59%"] }}
        title={t("account_addressDetailTitle")}
      >
        <BottomSheet.Content>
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
        </BottomSheet.Content>
      </BottomSheet>
    </>
  );
}
