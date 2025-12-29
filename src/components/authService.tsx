import auth from '@react-native-firebase/auth';
import storage from '@react-native-firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const authService = {
  signUpWithEmail: async (email: string, password: string) => {
    console.log('email: ', email);
    try {
      const userCredential = await auth().createUserWithEmailAndPassword(
        email,
        password,
      );
      return { success: true, user: userCredential.user };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  signInWithEmail: async (email: string, password: string) => {
    try {
      const userCredential = await auth().signInWithEmailAndPassword(
        email,
        password,
      );
      return { success: true, user: userCredential.user };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  signOut: async () => {
    try {
      await auth().signOut();
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  getCurrentUser: () => {
    return auth().currentUser;
  },

  resetPassword: async (email: string) => {
    try {
      await auth().sendPasswordResetEmail(email);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  updateProfile: async (displayName: string, photoURL?: string) => {
    try {
      const user = auth().currentUser;
      if (user) {
        await user.updateProfile({ displayName, photoURL });
        return { success: true };
      }
      return { success: false, error: 'No user logged in' };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  savePhoneNumber: async (userId: string, phoneNumber: string) => {
    try {
      await AsyncStorage.setItem(`phoneNumber_${userId}`, phoneNumber);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  getPhoneNumber: async (userId: string) => {
    try {
      const phoneNumber = await AsyncStorage.getItem(`phoneNumber_${userId}`);
      return phoneNumber || null;
    } catch (error: any) {
      console.log('Error getting phone number:', error);
      return null;
    }
  },

  updateEmail: async (newEmail: string) => {
    try {
      const user = auth().currentUser;
      if (user) {
        await user.updateEmail(newEmail);
        return { success: true };
      }
      return { success: false, error: 'No user logged in' };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  uploadProfileImage: async (imageUri: string, userId: string) => {
    try {
      const filename = `profile_images/${userId}_${Date.now()}.jpg`;
      const reference = storage().ref(filename);

      await reference.putFile(imageUri);
      const downloadURL = await reference.getDownloadURL();

      return { success: true, url: downloadURL };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  updateProfileWithoutImage: async (
    displayName: string,
    email?: string,
    phoneNumber?: string,
  ) => {
    try {
      const user = auth().currentUser;
      if (!user) {
        return { success: false, error: 'No user logged in' };
      }

      await user.updateProfile({
        displayName,
      });

      if (email && email !== user.email) {
        await user.updateEmail(email);
      }

      if (phoneNumber !== undefined) {
        await AsyncStorage.setItem(`phoneNumber_${user.uid}`, phoneNumber);
      }

      await user.reload();

      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  updateProfileWithImage: async (
    displayName: string,
    imageUri: string,
    email?: string,
    phoneNumber?: string,
  ) => {
    try {
      const user = auth().currentUser;
      if (!user) {
        return { success: false, error: 'No user logged in' };
      }

      const filename = `profile_images/${user.uid}_${Date.now()}.jpg`;
      const reference = storage().ref(filename);
      await reference.putFile(imageUri);
      const downloadURL = await reference.getDownloadURL();

      await user.updateProfile({
        displayName,
        photoURL: downloadURL,
      });

      if (email && email !== user.email) {
        await user.updateEmail(email);
      }

      if (phoneNumber !== undefined) {
        await AsyncStorage.setItem(`phoneNumber_${user.uid}`, phoneNumber);
      }

      await user.reload();

      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },
};
